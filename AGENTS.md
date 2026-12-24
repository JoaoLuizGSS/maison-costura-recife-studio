<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->
- Business data (prices, contacts, address, WhatsApp/Maps links) lives in src/lib/site.ts; edit there so all sections stay consistent.
- Keep one dependencies object for application packages and one devDependencies object for tooling; duplicate JSON keys silently discard required packages.
- Use bun.lock as the sole dependency lockfile and Bun for installs to avoid conflicting dependency trees.
- Keep Tailwind and its Vite integration on the same exact version; the shared Lovable Vite config already registers the plugin.
- Site images (including the logo) are imported from src/assets so they ship inside the build; Lovable-only CDN asset links break on GitHub-based external hosting.
- The AI assistant chat lives in src/routes/_authenticated/chat*.tsx (threaded, DB-persisted) with the streaming endpoint at src/routes/api/chat.ts calling Gemini through the Lovable AI Gateway; the system prompt is built in src/lib/chat.server.ts from src/lib/site.ts facts and must never state data that is not in site.ts.
- Analytics consent is owned by src/lib/consent.ts, with defaults in the root route head and UI in CookieBanner; read permission through that module so every tracking tool follows the visitor's choice.
- Workshop visibility shares getActiveWorkshops from site.ts across UI and assistant; seed the UI with the root loader timestamp and refresh after hydration and at Recife cutoffs to avoid hydration mismatches and stale offers.
