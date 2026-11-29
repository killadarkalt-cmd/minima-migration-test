import type { DictKey } from "./dictionary";

/** Map an auth error to friendly, translated copy. Unknown errors get a generic message. */
export function authErrorKey(
  error:
    { code?: string | undefined; message?: string; status?: number | undefined } | null | undefined,
): DictKey {
  if (!error) return "auth.err.generic";
  const code = error.code ?? "";
  const msg = (error.message ?? "").toLowerCase();
  if (code === "invalid_credentials" || msg.includes("invalid login credentials"))
    return "auth.err.invalid";
  if (code === "email_not_confirmed" || msg.includes("email not confirmed"))
    return "auth.err.unconfirmed";
  if (
    code === "weak_password" ||
    msg.includes("pwned") ||
    msg.includes("weak") ||
    msg.includes("password should")
  )
    return "auth.err.weak";
  if (
    code === "user_already_exists" ||
    code === "email_exists" ||
    msg.includes("already registered")
  )
    return "auth.err.exists";
  if (code.startsWith("over_") || error.status === 429 || msg.includes("rate limit"))
    return "auth.err.rate";
  if (code === "same_password") return "auth.err.same";
  if (
    code === "session_not_found" ||
    code === "session_expired" ||
    msg.includes("auth session missing")
  )
    return "auth.err.session";
  if (msg.includes("failed to fetch") || msg.includes("network")) return "auth.err.network";
  return "auth.err.generic";
}
