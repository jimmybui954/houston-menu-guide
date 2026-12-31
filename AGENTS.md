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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Client-only for now: no server functions, API routes, database or API keys. Why: the owner wants the first version to run with zero external setup.
- Menu data lives in `src/data/houstonMenus.ts` (`RestaurantMenu`); all UI text lives in `src/data/translations.ts`. Never hard-code visible or ARIA text in components — add a key for every language. Why: five-language switching must cover everything.
- Browser-only APIs (`localStorage`, `speechSynthesis`, `URL.createObjectURL`) are reached only through guarded helpers (`src/utils/safeStorage.ts`, `src/hooks/useSpeech.ts`) or inside effects/handlers. Why: pages are server-rendered first.
- Interactive targets are at least 44×44px (`min-h-11`), colors come from tokens in `src/styles.css` (light + `.hc` high-contrast), and state is never shown by color alone. Why: WCAG 2.2 AA is a hard requirement.
- Pure rules (filters, price/text fallback, JSON import) live in `src/utils/` with tests in `src/test/menu-rules.test.ts`.
