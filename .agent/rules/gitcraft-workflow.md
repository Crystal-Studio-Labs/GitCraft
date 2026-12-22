---
trigger: always_on
description: GitCraft repository ownership, quality checks, localhost preview, and commit-before-push approval rules.
---

# GitCraft Workspace Rules

## 1. Project Context & Ownership
- **Project:** GitCraft — open-source (MIT), self-hostable GitHub profile & dynamic SVG card studio by Crystal Studio Labs.
- **Assigned Leads:** Shuvransu Sekhar Sahoo (`@SahooShuvranshu`, Owner/Admin) and Pruthiraj Lenka (`@Pruthiraj2007`, Maintain).
- **Read-Only Members:** `@SnehalMoharana`, `@Subhankar101`.
- **Reference Docs:** Always consult `INFO.md`, `docs/THEME_SPEC.md`, and `handoff.md` before modifying SVG skins, API routes, or auth flows.

## 2. Mandatory Commit, Localhost Preview & Push Protocol
- **Never push automatically after a commit.**
- When changes are ready and committed locally:
  1. Run `npm run validate:svg`, `npx tsc --noEmit`, and `npm run build` (for relevant code changes).
  2. Start the local server on `http://localhost:3000` (`npm run start` or `npm run dev`) so Crystal / Pruthiraj can inspect the live result.
  3. **Stop and ask the user for explicit permission** before running `git push`.

## 3. Core Engineering Guardrails
- Keep Copy and `README.md` Download 100% functional without login.
- Keep all SVGs free of `<script>`, external URLs, and external fonts, with `@media (prefers-reduced-motion: reduce)` and light/dark mode parity.
- Never copy proprietary templates, artwork, or code from external commercial sites.
- Never commit `.env.local` or print secret values (`GITHUB_TOKEN`, `GITHUB_CLIENT_SECRET`, `AUTH_SECRET`).
