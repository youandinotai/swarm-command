# Mission Control: Agency Swarm v5 — PRD

## Original Problem Statement
Build a production-grade orchestration dashboard called "Mission Control: Agency Swarm v5 (Haiku-Sonnet 3.5 Edition)" — the visual command center for 144+ specialized AI agents. Evolved into a 24/7 Live Stream platform (#FORTHEKiDS) with viewer-safe outputs, 10% charity auto-allocation, and game integration hooks.

## Architecture
- **Backend:** FastAPI (Python 3.11) + Motor (async MongoDB) + emergentintegrations for Claude 3.5 Haiku/Sonnet routing. All routes prefixed `/api`.
  - _Note:_ User requested Node/Express; environment is FastAPI-locked (supervisor + emergentintegrations = Python). Delivered FastAPI as functional equivalent.
- **Frontend:** React 19 + Tailwind + shadcn/ui + @hello-pangea/dnd + recharts + sonner. Swiss dark high-contrast aesthetic (Archetype 4).
- **Persistence:** MongoDB collections: `tasks`, `ledger`, `compliance`, `status_checks`.
- **LLM Routing:** `EMERGENT_LLM_KEY` → Speed mode (claude-haiku-4-5-20251001) / Reasoning mode (claude-sonnet-4-6). SSE streaming with `X-Accel-Buffering: no`.

## User Personas
- **Studio Producer** — orchestrates 144+ agents from a single console for a 24/7 live stream.
- **Charity Steward** — audits the 10% #FORTHEKiDS ledger transparently.
- **Stream Viewer** — sees only redacted, viewer-safe output.
- **Game Ops** — pings NPC memory hooks (GEMinEYE / OpenAEYE) as the MMORPG comes online.

## Core Requirements (Static)
1. 148 agents across 16 categories, searchable + filterable.
2. Swarm Engine with Speed/Reasoning mode toggle + live SSE console.
3. Hermes Kanban with drag-and-drop across NOW/NEXT/BLOCKED/DONE, real-time sync.
4. Charity Ledger with 10% auto-allocation, area chart, running totals.
5. 18+ age verification gate + ToS acceptance (non-skippable).
6. Redacted Mode toggle for viewer-safe streaming.
7. Dream Online MMORPG hooks (GEMinEYE + OpenAEYE placeholders).
8. Swiss dark aesthetic: #0A0A0A base, #00F0FF accent, JetBrains Mono, zero radius, sharp borders, no shadows.

## Implemented (2026-02-01)
- Backend: 148 agents seeded, all CRUD endpoints, SSE streaming via Emergent LLM key, compliance + charity + game hook APIs.
- Frontend: Age gate, header with 5-tab nav + compliance indicator + Redacted toggle, Agent Library grid with sidebar filter, Swarm Engine with live console, Hermes Kanban with @hello-pangea/dnd, Charity Ledger with recharts area chart, Game Hooks console.
- Testing: 100% pass on 20 backend pytest tests + full Playwright frontend suite (age gate → dashboard → streaming → kanban → ledger → game).

## Prioritized Backlog

### P1 — Next Session
- Real Kanban drag-and-drop e2e test (react-beautiful-dnd hard to simulate).
- Persist selected agents across tabs (currently in memory).
- Extract server.py routes into modules (`routes/agents.py`, `routes/swarm.py`, etc.) as it grows past ~500 lines.

### P2 — Nice-to-Have
- Replace native date input in AgeGate with shadcn Calendar.
- Silence recharts container-size console warning with explicit min-height.
- Add per-user session isolation (compliance is currently device-local via localStorage).
- Live WebSocket for Kanban updates (currently 5s poll).

### P3 — Future
- Wire OmniRoute :20128 proxy for cost destruction.
- Real GEMinEYE/OpenAEYE NPC memory implementation (currently stub).
- Twitch/YouTube stream overlay for viewer-safe Kanban.
- Sunday charity payout automation.

## Endpoints Summary
```
GET  /api/                            → service metadata
GET  /api/health                      → db ping
GET  /api/agents?category&q           → 148 agents (filterable)
GET  /api/agents/categories           → 16 categories
GET  /api/agents/{id}                 → single agent
POST /api/tasks                       → create task
GET  /api/tasks?status                → list tasks
PATCH /api/tasks/{id}/status          → move on kanban
DELETE /api/tasks/{id}                → remove
POST /api/swarm/execute/{id}          → SSE stream via Claude
POST /api/charity/entries             → 10% auto-alloc
GET  /api/charity/entries             → ledger
GET  /api/charity/summary             → totals
POST /api/compliance/verify           → 18+ + ToS
GET  /api/compliance/status           → verification stats
POST /api/game/memory/ping            → NPC prime (GEMinEYE/OpenAEYE)
GET  /api/game/status                 → game hook status
GET  /api/stream/config               → OmniRoute meta
```
