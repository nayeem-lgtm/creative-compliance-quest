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

## Training content

- Each training program is a folder under `src/content/<program>/`: `steps/*.md` holds the source manual's text word for word, `steps.ts` the step order, `quizzes.ts` the questions per step, and `src/content/programs.ts` registers it. Why: wording must stay identical to the source document, so it lives apart from the screens.
- Pictures from a manual are Lovable assets in `src/assets/sop/`, referenced in the step text by pointer name (`![caption](sop-fig-p10-1)`). Why: keeps binaries out of the repo.
- Step gating and quiz grading are pure functions in `src/lib/training-progress.ts`, covered by `src/test/training.test.ts`; screens never re-implement them. Why: one tested place for the pass/unlock rule.
- Progress is read only through `src/hooks/use-training-progress.ts`. Why: the storage behind it can change (browser now) without touching screens.
- Admin screens are routes under `/admin` (overview, program, step preview); employee screens are `/` and `/training/*`. The side menu picks the view from the path. Why: the two views stay separate so sign-in roles can later guard `/admin` alone.
