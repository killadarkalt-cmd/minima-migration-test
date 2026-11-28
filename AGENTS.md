## Project rules

- Demo planner data lives in a single reducer (`src/lib/planner-logic.ts`) persisted to localStorage by `PlannerProvider`; the digital planner, dashboard and printable page all read this one state so paper and screen never diverge.
- The `/app` layout route is `ssr: false` because its data comes from browser storage; public marketing/auth pages stay SSR.
- Plan gating goes through `src/lib/plans.ts` (`canUse`, `isThemeAvailable`, `isGradientAvailable`); never check plan names inline.
- All UI copy goes through `useI18n().t()` with keys in `src/lib/dictionary.ts`; the Arabic dictionary is typed against the English keys so missing translations fail typecheck.
- Use logical CSS properties (ms/me/ps/pe/start/end) and `rtl:` variants so Arabic RTL works; never letter-space Arabic (use the `eyebrow` utility).
- Planner themes and gradients are CSS `[data-theme]` / `[data-gradient]` overrides in `src/styles.css`, so swatches reuse the same tokens.
- Session-only uploads (custom stickers) carry `customSrc` and are stripped by `serializeState` so they are never persisted.

<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

- Public plan features, availability and monthly/annual numeric prices use `src/lib/catalog-products.ts`; comparison and product pages reuse it so catalogue status stays consistent.

- Public price displays use PlanPrices/PriceText and checkout search uses checkoutSelection; shared validation and formatting prevent pricing drift without enabling purchases.
