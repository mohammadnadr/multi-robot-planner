# Multi-Robot Planner

Educational **Multi-AGV / multi-robot task allocation and path planning** simulator (React + TypeScript).

**Live demo (desktop):** [https://mohammadnadr.github.io/multi-robot-planner/](https://mohammadnadr.github.io/multi-robot-planner/)

**Live demo (mobile / responsive):** [https://mohammadnadr.github.io/multi-robot-planner/mobile/](https://mohammadnadr.github.io/multi-robot-planner/mobile/) — same GitHub Pages deploy as the desktop demo (`deploy-pages.yml` builds both paths). On a phone, use this `/mobile/` URL (not a bookmark to an old build). If you still see the old “Calculating paths…” screen, hard-refresh Safari (long-press ↻) or delete and re-add the home-screen shortcut — the live app shows a **Running planners** wizard with ACO and Genetic steps and a progress bar.

## Algorithms

| Algorithm | Module | Idea |
|---|---|---|
| Ant Colony (ACO) | `src/algorithms/aco.ts` | Pheromone search over task→robot assignment |
| Genetic Algorithm | `src/algorithms/genetic.ts` | Evolve task order + robot load splits |

Shared geometry / timing / conflict / energy-cost code lives under `src/planning/` and `src/cost/`.

## Rules

- One item capacity; reverse out of shelves; return home when done
- Grid size **10×10** to **30×30** (default **20×20**); **four product types (A–D)** for now
- Up to **four robots** on the map (lower index = higher conflict priority)
- Shared corridors/cells allowed
- Never same cell at the same time — lower-priority robot inserts waits
- No head-on pass-through in a corridor (edge swap conflicts insert waits before rerouting)
- Motion cost from energy(v,a) × energy price (plus ops fees)

## Routes

| Path | Page |
|---|---|
| `/` | Redirects to `/editor` |
| `/editor` | Map editor |
| `/results` | Compare ACO and Genetic |
| `/animation/:algorithmId` | Playback (`aco`, `genetic`) |

## Local run

```bash
npm install
npm run dev
```

Open the local URL, edit the map, set demand, click **Run All Algorithms**.
