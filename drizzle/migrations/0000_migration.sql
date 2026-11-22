-- Minimal profile: only what the app needs (optional display name + language).
CREATE TABLE public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name text CHECK (display_name IS NULL OR char_length(display_name) <= 60),
  preferred_language text NOT NULL DEFAULT 'en' CHECK (preferred_language IN ('en', 'ar')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own profile" ON public.profiles
  FOR SELECT TO authenticated USING (auth.uid() = id);
CREATE POLICY "Users can create their own profile" ON public.profiles
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update their own profile" ON public.profiles
  FOR UPDATE TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

-- One planner document per user: schedule entries, tasks, notes, habits,
-- week notes, sticker board and personalization preferences.
CREATE TABLE public.planner_data (
  user_id uuid PRIMARY KEY,
  data jsonb NOT NULL,
  schema_version integer NOT NULL DEFAULT 1,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT planner_data_is_object CHECK (jsonb_typeof(data) = 'object'),
  CONSTRAINT planner_data_size CHECK (octet_length(data::text) <= 1000000)
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.planner_data TO authenticated;
GRANT ALL ON public.planner_data TO service_role;

ALTER TABLE public.planner_data ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own planner" ON public.planner_data
  FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users can create their own planner" ON public.planner_data
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own planner" ON public.planner_data
  FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete their own planner" ON public.planner_data
  FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- Keep updated_at fresh.
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER profiles_set_updated_at BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER planner_data_set_updated_at BEFORE UPDATE ON public.planner_data
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Create the profile row on sign-up.
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  name text := nullif(left(trim(coalesce(NEW.raw_user_meta_data ->> 'display_name', '')), 60), '');
  lang text := CASE WHEN NEW.raw_user_meta_data ->> 'preferred_language' = 'ar' THEN 'ar' ELSE 'en' END;
BEGIN
  INSERT INTO public.profiles (id, display_name, preferred_language)
  VALUES (NEW.id, name, lang)
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();