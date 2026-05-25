# task-persistence Specification

## Purpose
TBD - created by archiving change modern-todo-list. Update Purpose after archive.
## Requirements
### Requirement: Tasks persist in local storage

The application SHALL save the full task list to browser `localStorage` whenever tasks are added, deleted, or toggled.

#### Scenario: Save after mutation

- **WHEN** the user adds, deletes, or toggles a task
- **THEN** the updated task list is written to `localStorage` under a dedicated application key

### Requirement: Tasks restore on page load

The application SHALL load previously saved tasks when the page is opened or refreshed.

#### Scenario: Restore saved tasks

- **WHEN** the user opens or refreshes the page and valid saved data exists
- **THEN** all previously saved tasks appear in the list with correct text and completion state

#### Scenario: Handle missing storage data

- **WHEN** the user opens the page and no saved data exists
- **THEN** the task list starts empty with no errors shown to the user

#### Scenario: Handle corrupt storage data

- **WHEN** saved data cannot be parsed as a valid task array
- **THEN** the application starts with an empty task list and does not crash

### Requirement: Persisted task identity is stable

Each persisted task SHALL include a stable unique identifier so toggling and deleting target the correct task after reload.

#### Scenario: Identity survives reload

- **WHEN** the user reloads the page after creating tasks
- **THEN** each task retains the same identifier and can still be toggled or deleted correctly

