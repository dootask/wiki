# DooTask Wiki & Help Center (`wiki`)

Enterprise team wiki and external public help center plugin for DooTask v2 (comparable to Notion, GitBook, and Confluence).

## Highlights

- **Multi-Space & Fine-Grained Permissions**: Organize documentation by spaces (`all_write`, `all_read`, or `restricted` to selected DooTask users & departments). Toggle any space as a login-free **Public Help Center** (`/p/:spaceSlug` & `/p/:spaceSlug/:docSlug`) with transparent `?embed=1&hideHeader=1&theme=dark` iframe support.
- **Infinite Document Tree & Rich Markdown Experience**: Collapsible parent-child hierarchy, reparenting, ordering, Edit / Split Preview / Read modes, `/` slash command menu (headings, tables, task checklists, info/tip/warning/danger callouts, code blocks, dividers), `Ctrl+V` clipboard screenshot auto-upload, floating TOC outline, Prev/Next navigation, and 5 built-in templates (SOP, Meeting Notes, API Spec, Onboarding, Postmortem).
- **Lifecycle, Freshness Review & Version Diff Rollback**: `draft` / `published` / `needs_review` workflow, configurable review cycles (30/90/180/365 days or custom due date) to prevent stale docs, automatic version snapshots with red/green line-level Diff viewer and one-click rollback.
- **Full-Text Search, Collaboration & Visitor Feedback Loop**: SQLite full-text search with permission isolation and keyword highlighting, mandatory read acknowledgements, threaded comments, one-click DooTask task creation, Markdown export & print view, plus public help center helpfulness voting that feeds directly into the internal Health & Feedback dashboard with `.xlsx` reporting.
- **Ultra-Lightweight Native Stack**: 100% MoonBit 1.0 Native single binary + SQLite WAL + React 19 Vite SPA + pre-compressed `.br` / `.gz` static delivery (`<= 35 MB` distroless image).
