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

## Architecture

- Build the landing page as nine chapter components under `src/components/landing`, with editable product content in `src/config` so each chapter can keep a distinct composition without duplicating commercial facts.
- Keep calculator formulas in `src/lib/calculator.ts` with focused Vitest coverage, and keep presentation progress client-side because navigation progress does not need backend persistence.

- Store the proof archive in Lovable Cloud with a single case model and universal case route; isolate archive UI under `src/components/archive` so the other chapters remain unchanged.
- Enforce archive admin access through protected role records, authenticated server functions and RLS; private media becomes readable only when linked to a published, consented case.
