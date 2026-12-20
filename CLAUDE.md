# CLAUDE.md — Joni Osh №1

## Project Identity & Stack
- **Project:** Joni Osh №1 (Samarkand Plov Center since 2014) — "Mehr Muhabbat ila"
- **Stack:** React, Vite, TypeScript, Tailwind CSS, local JSON i18n (`en`, `ru`, `uz`, default `EN`).
- **Design System:** Emerald (`#06402B` / `#0A5C36`), Amber (`#E67E22` / `#F59E0B`), Cream background (`#FAF9F6`). Mobile-first tourist-optimized design.

## Development Rules & Conventions
1. **One Task Per Prompt:** Execute phases sequentially. Do not dump or build all sections at once.
2. **No Backends / Secrets:** 100% static frontend application. No API keys, external databases, or AI SDKs (`@google/genai`).
3. **Modular Components:** Keep components small, decoupled, and reusable. Always include safe image fallbacks for `public/images/`.
4. **Localization First:** All user-facing strings must be pulled from i18n dictionaries (`en`, `ru`, `uz`).
5. **SEO & Accessibility:** Maintain valid HTML5 semantic tags, single `<h1>`, proper `alt` attributes, and `Restaurant` JSON-LD schema.
6. **Testing & Git:** Write unit tests using Vitest for every implemented feature. Run security checks before committing.

## Git Commit Attribution
- End git commit messages with:
  `Co-Authored-By: Claude Code <noreply@anthropic.com>`
- End pull request descriptions with:
  `🤖 Generated with [Claude Code](https://claude.com/claude-code)`
