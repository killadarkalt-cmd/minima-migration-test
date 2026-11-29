# MINIMA - Migration Test

Create a separate migration-test project named "MINIMA — Migration Test". This is a rebuild/test copy only; do not claim to import or overwrite the original MINIMA project in Floot. Preserve the existing project externally.

Build a polished, responsive bilingual (English/Arabic) student planner website for the MINIMA brand. Brand line: "PLAN BETTER. LIVE BETTER." Product family: MINIMA CLEAR. Visual direction: calm, minimal, premium, paper-inspired; warm cream backgrounds, deep forest green accents, restrained typography, subtle shadows, elegant spacing, refined micro-interactions and tasteful motion. Support proper RTL layout for Arabic, with a clear language toggle.

Build a complete frontend prototype with these areas:

1. Landing page: hero, product benefits, feature sections, plan comparison, FAQ, footer, strong responsive mobile layout.
2. Authentication screens/UI: sign in, sign up, password reset. Do not invent real credentials or claim auth is connected until configured.
3. Protected-feeling dashboard UI: overview, priorities, weekly schedule, notes, task completion, deadlines and habit tracking. Provide an obvious sidebar/navigation and working mobile menu.
4. Planner editor: weekly default view plus daily and monthly views; add/edit/delete schedule entries and tasks; notes; mark tasks complete; simple time slots and days. Make interactions functional in the prototype and persist locally if no backend is connected.
5. Printable planner: print-friendly layout using the same schedule data as the digital planner.
6. Personalization: solid colour themes, a few gradient presets, built-in sticker collection, and a sticker board where stickers can be moved/resized/rotated if feasible. Keep custom sticker upload UI clearly marked as prototype until secure storage is configured.
7. Plans: Starter (free) and MINIMA CLEAR (paid concept). Starter includes core digital planner, basic views, tasks, notes, basic printable, limited themes and built-in stickers. CLEAR concept includes advanced customization, custom gradients, sticker upload, custom layouts and saved themes. Do not set live prices or enable checkout.
8. Checkout page as a safe non-live preview only. Clearly label payments as not enabled; no payment provider, payment credentials, or live transactions.

Engineering expectations: use reusable components, clean TypeScript, accessible controls, sensible responsive behavior, reduced-motion support, and consistent design tokens. Avoid fake backend success states. If no database/auth is configured, label the prototype behavior accurately and use local demo state. Do not publish the site. After building, summarize what works, what is mock/demo only, and any setup required.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/b5f05b50-c213-4259-9725-d3cf2175e8b6).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
