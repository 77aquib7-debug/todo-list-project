## 1. HTML structure

- [x] 1.1 Build `index.html` with header, task form (input + add button), task list container, and empty-state element
- [x] 1.2 Link `style.css` and `script.js`; use semantic elements (`main`, `form`, `ul`/`li`, `label`, `button`)

## 2. Styling and responsive UI

- [x] 2.1 Add CSS variables for colors, spacing, typography, and max-width container
- [x] 2.2 Style task rows, completed state (strikethrough/emphasis), hover/focus states, and empty state
- [x] 2.3 Add responsive rules for mobile (full-width, touch targets ≥44px) and desktop (centered layout)
- [x] 2.4 Optional: support `prefers-color-scheme` for light/dark appearance

## 3. Task state and rendering

- [x] 3.1 Define task model `{ id, text, completed }` and in-memory `tasks` array
- [x] 3.2 Implement `render()` to sync DOM list from state (use `textContent`, no `innerHTML` for user text)
- [x] 3.3 Implement `addTask(text)` with trim and empty rejection
- [x] 3.4 Implement `deleteTask(id)` and `toggleTask(id)`
- [x] 3.5 Wire form submit, Enter key, checkbox toggle, and delete button events

## 4. Local storage persistence

- [x] 4.1 Implement `loadTasks()` from `localStorage` key `todo-app-tasks` with safe parse fallback to `[]`
- [x] 4.2 Implement `saveTasks()` called after every add/delete/toggle
- [x] 4.3 Call `loadTasks()` on DOM ready then initial `render()`
- [x] 4.4 Handle `QuotaExceededError` with a non-blocking user-visible message

## 5. Accessibility and polish

- [x] 5.1 Add `aria-label` on delete buttons and proper checkbox/`label` associations
- [x] 5.2 Ensure visible `:focus-visible` styles on all interactive elements
- [x] 5.3 Clear input after successful add; refocus input for fast entry

## 6. Dev workflow and verification

- [x] 6.1 Add `npm run start` script (e.g. `npx --yes serve .`) in `package.json` for local preview
- [x] 6.2 Manual test: add, complete, delete, empty submit rejected, refresh restores tasks
- [x] 6.3 Manual test: corrupt `localStorage` value falls back to empty list without crash
- [x] 6.4 Manual test: layout at 320px and 1024px viewports per responsive-ui spec
