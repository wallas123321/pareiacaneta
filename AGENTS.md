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

- Single sales landing page at `/`, no backend: sections live in `src/components/landing/`, one file per section, composed in `landing-page.tsx`. Why: keeps each component small and the route file thin.
- All page copy and image references live in `src/components/landing/content.ts`. Why: copy changes never touch layout code.
- Checkout link and launch deadline come only from `src/config.ts`; price/expiry logic only from `getOfferState` in `src/lib/offer.ts` (tested in `src/test/offer.test.ts`), read in components via `useOffer()`. Why: one source of truth for what the page charges and when.
- Light sections use the default tokens; dark sections add the `dark` class (see `Section tone="dark"`). Colors only via tokens in `src/styles.css`. Why: both themes coexist on one page.
- Images are CDN pointers in `src/assets/*.asset.json`. Why: binaries stay out of the repo.
