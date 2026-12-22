# AGENTS.md — GitCraft

Read [`INFO.md`](INFO.md) and [`.agent/rules/gitcraft-workflow.md`](.agent/rules/gitcraft-workflow.md) before working in this repository.

## Key Rules for All AI Agents
1. **Ownership:** Managed by `@SahooShuvranshu` (Admin) and `@Pruthiraj2007` (Maintain).
2. **Never auto-push after commit:** After `git commit`, always run checks (`npm run validate:svg`, `npx tsc --noEmit`, `npm run build`), start `http://localhost:3000` so the user can review the live app, and **ask for explicit permission before running `git push`**.
3. **Zero-login core:** Copy/Download and SVG generation must always work without authentication.
4. **SVG safety:** Every SVG skin/section must pass `npm run validate:svg` and honor `docs/THEME_SPEC.md`.
