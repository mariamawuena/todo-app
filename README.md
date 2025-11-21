# Todo app

Todo application built with Vue 3, TypeScript, and Tailwind CSS.

## Run

### Prerequisites
- **Node.js** 18+ (required for Vite 7)

### Install & start
```bash
npm i && npm run dev
```

### Build & preview
```bash
npm run build && npm run preview
```

## Use

### 30-second walkthrough

1. **Create** — Click "New task" to add a task with title, subtitle, notes, priority, and subtasks
2. **Prioritize** — Set priority (low/medium/high) when creating or editing tasks
3. **Mark done** — Click the checkbox on any task to mark it complete
4. **Undo** — After deleting or toggling a task, use the toast notification to undo within 5 seconds
5. **Search/filter** — Use the search bar to find tasks by title, subtitle, or notes. Filter by "all", "active", or "done". Sort by "latest updated" or "priority"

### Keyboard shortcuts & accessibility

- **ESC** — Close the task form dialog
- All interactive elements are keyboard accessible
- Form inputs use proper labels and ARIA attributes
- Checkboxes use `aria-pressed` for screen reader support

## Design choices

### State & persistence

The app uses **LocalStorage** for persistence with automatic save on every change. A lightweight composable (`useTodoStore`) manages state without external libraries, keeping the codebase simple while centralizing business logic. The persistence layer includes corruption fallback—if stored data is invalid JSON, the app resets gracefully without breaking the UX.

### Priority

Three priority levels (low, medium, high) with visual color coding:
- **Low** — Green badge
- **Medium** — Orange badge  
- **High** — Red badge

Priority affects sorting when "Priority" sort mode is selected, ordering tasks high → medium → low.

### Sorting

Two sort modes:
- **Latest updated** (default) — Most recently modified tasks appear first. This prioritizes active work.
- **Priority** — Tasks ordered by priority level, then by update time within each level.

### Undo

Undo supports two actions with a 5-second window:
- **Delete** — Restores the deleted task to its original position
- **Toggle done** — Reverts a task's completion status

Undo actions are shown via toast notifications that auto-dismiss after 5 seconds. The undo state is cleared automatically to prevent stale actions.