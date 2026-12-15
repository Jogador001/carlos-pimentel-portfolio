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

## Portfolio architecture
- Keep Home, Projects, Services, About and Contact in distinct file routes, with the persistent PortfolioLayout around its Outlet in __root.tsx so preferences survive navigation.
- Keep shared bilingual copy, poster content and route metadata in src/components/portfolio, outside the route directory, so route modules remain small.
- Use the validated lang search parameter for server-rendered metadata and save browser language/theme preferences only after hydration to avoid mismatches.
- Contact is direct links only; do not reintroduce forms, personal-data processing or contact endpoints.
- The typographic portrait panel in the hero is deliberately isolated in portrait-wrap so a supplied real portrait can replace it without changing the hero layout.
- All poster colors, motion and textures live in src/styles.css; keep essential content visible without animation and respect reduced motion.

- Set baseline security headers in the server entry on normal and error responses; keep CSP compatible with SSR and preview, and leave HTTPS termination and edge abuse controls to hosting.
