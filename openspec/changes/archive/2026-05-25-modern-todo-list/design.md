## Context

The repository hosts a comparison between vibe-coded and spec-driven (OpenSpec) implementations. Root-level `index.html`, `style.css`, and `script.js` are currently empty placeholders. This change delivers the SDD-backed Todo List as a vanilla web app with no framework, minimizing dependencies while meeting persistence and UI requirements from the proposal.

## Goals / Non-Goals

**Goals:**

- Single-page app with add, delete, and complete-toggle for tasks
- Client-only persistence via `localStorage`
- Responsive, modern UI with accessible controls
- Clear module boundaries in JS (state, storage, DOM) for maintainability and testability

**Non-Goals:**

- User accounts, cloud sync, or backend APIs
- Due dates, priorities, tags, or subtasks
- Offline PWA install, service workers, or push notifications
- Unit/E2E test harness in this change (manual verification only unless added later)
- Build step or TypeScript (plain HTML/CSS/JS unless tooling is trivial)

## Decisions

### 1. Vanilla HTML/CSS/JavaScript (no React/Vue)

**Choice:** Implement with semantic HTML, CSS custom properties, and ES modules or a single IIFE in `script.js`.

**Rationale:** Matches empty scaffold, zero build config, fast load, and aligns with a teaching/demo repo. Requirements are small enough that a framework adds ceremony without benefit.

**Alternatives considered:** Vite + React (heavier setup); Vue CDN (extra dependency).

### 2. Task data model

**Choice:** Each task is `{ id: string, text: string, completed: boolean }`. `id` is `crypto.randomUUID()` or `Date.now().toString(36)` fallback.

**Rationale:** Stable keys for list keys in DOM and storage; toggle/delete target by `id` not index.

### 3. State management pattern

**Choice:** In-memory array `tasks` as source of truth; every mutation calls `saveTasks()` then `render()`.

**Rationale:** Simple unidirectional flow avoids sync bugs between DOM and state.

### 4. Persistence

**Choice:** `localStorage` key `todo-app-tasks`, JSON array. On load: `JSON.parse` with try/catch; invalid/missing data → `[]`.

**Rationale:** Meets persistence requirement; namespaced key avoids collisions.

### 5. UI structure

**Choice:**

- Header with app title
- Form: text input + "Add" button (Enter submits)
- `<ul>` of task items: checkbox (complete), label/text, delete button
- Empty state message when no tasks
- CSS: flex/grid, max-width container, system font stack + one accent color, `prefers-color-scheme` optional light/dark

**Rationale:** Familiar todo UX; responsive via fluid width and touch-friendly hit targets (min 44px).

### 6. Accessibility

**Choice:** Labels tied to inputs, `aria-label` on icon-only delete, completed tasks use `text-decoration` + `aria-checked` on checkboxes.

**Rationale:** Meets modern UI bar without full audit scope.

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| `localStorage` quota or private mode blocks writes | Catch `QuotaExceededError`; show brief inline error; keep in-memory state for session |
| XSS via task text if rendered as HTML | Always use `textContent` / `createTextNode`, never `innerHTML` for user text |
| Stale tab overwrites storage | Accept last-write-wins; document as known limitation |
| No automated tests | Spec scenarios map to manual checklist in tasks.md |

## Migration Plan

1. Implement `index.html` structure, `style.css`, `script.js` logic.
2. Verify in browser: add, complete, delete, refresh persistence.
3. Optional: add `npm run start` using `npx serve` or similar for local preview.
4. Rollback: revert the three root files; clear `localStorage` key if needed.

## Open Questions

- None blocking implementation. Optional future: filter (all/active/completed), keyboard shortcuts.
