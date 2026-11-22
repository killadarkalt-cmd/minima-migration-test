import { Textarea } from "@/components/ui/textarea";
import { useI18n } from "@/lib/i18n";
import { usePlanner } from "@/lib/planner-store";

export function WeekNote({ week }: { week: string }) {
  const { t } = useI18n();
  const { state, dispatch } = usePlanner();
  return (
    <div className="space-y-2">
      <label htmlFor={`week-note-${week}`} className="font-display text-xl">
        {t("planner.weekNote")}
      </label>
      <Textarea
        id={`week-note-${week}`}
        value={state.weekNotes[week] ?? ""}
        onChange={(e) => dispatch({ type: "weekNote/set", week, text: e.target.value })}
        placeholder={t("planner.weekNotePh")}
        rows={6}
        className="ruled resize-none border-0 bg-transparent px-0 leading-7 shadow-none focus-visible:ring-0"
      />
    </div>
  );
}
