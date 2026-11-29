export type RecoveryLinkMode = "request" | "verifying" | "update" | "expired";

/** Interpret both hash-token and PKCE recovery links without reading credentials. */
export function recoveryLinkMode(
  hash: string,
  search: string,
  recoveryEvent: boolean,
): RecoveryLinkMode {
  if (hash.includes("error_code=") || hash.includes("error=")) return "expired";
  if (recoveryEvent || hash.includes("type=recovery")) return "update";
  if (new URLSearchParams(search).has("code")) return "verifying";
  return "request";
}
