# Jira At Home

A self-hosted project planner with task lists, sprints, and Gantt-style critical-path tracking.
Runs a Next.js server that serves the planner UI and persists every change to a local JSON file.
No database, no native build tools, no cloud account.

## Features

- Hierarchical task list (summary tasks, milestones, predecessors, percent complete)
- Sprint planning with per-sprint people and a designated quarterback (QB)
- Gantt-style timeline with critical-path framing
- People and component filtering
- Auto-save: edits persist ~1 second after each change
- Ships with a small demo project so the board is populated on first run

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Persistence: a plain JSON store at `data/planner.json`, read/written through
  `/api/load` and `/api/save` (see `lib/db.ts`). No external database.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:8502 -- it redirects to the planner. The dev server binds to
`0.0.0.0:8502`, so others on your LAN can reach it at `http://<your-ip>:8502`.

For a persistent server:

```bash
npm run build
npm run start
```

## Where data lives

All task and sprint data is stored in `data/planner.json`. The repo ships with demo data in that
file; replace it (or just edit in the UI) to make it your own. The embedded task list in
`public/planner.html` is only a fallback used before the first save.

> Single-writer model: the last save wins. If two people edit at once, the second save overwrites
> the first -- coordinate before editing simultaneously.

## License

MIT -- see [LICENSE](LICENSE).
