"""Mission Control: Agency Swarm v5 - Backend API
FastAPI orchestration server (production-grade equivalent to Node/Express).
Powers 144+ AI agents, Swarm Engine, Hermes Kanban, Charity Ledger, Compliance.
"""
import os
import uuid
import logging
import asyncio
from pathlib import Path
from datetime import datetime, timezone
from typing import List, Optional, Literal

from fastapi import FastAPI, APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv
from pydantic import BaseModel, Field, ConfigDict

from agents_seed import AGENTS

# ---------- Bootstrap ----------
ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

MONGO_URL = os.environ["MONGO_URL"]
DB_NAME = os.environ["DB_NAME"]
EMERGENT_LLM_KEY = os.environ.get("EMERGENT_LLM_KEY", "")

client = AsyncIOMotorClient(MONGO_URL)
db = client[DB_NAME]

app = FastAPI(title="Mission Control: Agency Swarm v5", version="5.0.0")
api = APIRouter(prefix="/api")

logging.basicConfig(level=logging.INFO, format="%(asctime)s | %(levelname)s | %(message)s")
log = logging.getLogger("mission-control")


# ---------- Models ----------
def _now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


class Agent(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    name: str
    category: str
    description: str


class TaskCreate(BaseModel):
    title: str
    prompt: str
    agent_ids: List[str] = Field(default_factory=list)
    mode: Literal["speed", "reasoning"] = "speed"
    redacted: bool = False


class Task(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    prompt: str
    agent_ids: List[str] = Field(default_factory=list)
    mode: Literal["speed", "reasoning"] = "speed"
    status: Literal["now", "next", "blocked", "done"] = "next"
    redacted: bool = False
    result: Optional[str] = None
    result_redacted: Optional[str] = None
    created_at: str = Field(default_factory=_now_iso)
    updated_at: str = Field(default_factory=_now_iso)


class TaskStatusUpdate(BaseModel):
    status: Literal["now", "next", "blocked", "done"]


class LedgerEntryCreate(BaseModel):
    description: str
    amount: float  # gross amount in USD
    source: str = "manual"


class LedgerEntry(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    description: str
    amount: float
    charity_amount: float
    source: str
    timestamp: str = Field(default_factory=_now_iso)


class ComplianceRecord(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    dob: str  # YYYY-MM-DD
    age_confirmed: bool
    tos_accepted: bool
    timestamp: str = Field(default_factory=_now_iso)


class ComplianceCreate(BaseModel):
    dob: str
    tos_accepted: bool = True


# ---------- Utilities ----------
REDACT_TOKENS = [
    "fuck", "shit", "bitch", "damn", "cunt", "ass", "bastard", "dick", "piss",
]


def redact(text: str) -> str:
    if not text:
        return text
    out = text
    lower = out.lower()
    for token in REDACT_TOKENS:
        idx = 0
        while True:
            i = lower.find(token, idx)
            if i == -1:
                break
            out = out[:i] + "█" * len(token) + out[i + len(token):]
            lower = out.lower()
            idx = i + len(token)
    return out


def _model_for_mode(mode: str) -> tuple[str, str]:
    """Return (provider, model_name) tuple for the given mode."""
    if mode == "reasoning":
        return ("anthropic", "claude-sonnet-4-6")
    return ("anthropic", "claude-haiku-4-5-20251001")


# ---------- Health ----------
@api.get("/")
async def root():
    return {
        "service": "Mission Control: Agency Swarm v5",
        "tagline": "#FORTHEKiDS",
        "agents": len(AGENTS),
        "status": "operational",
    }


@api.get("/health")
async def health():
    try:
        await db.command("ping")
        return {"status": "ok", "db": "connected"}
    except Exception as e:
        raise HTTPException(500, f"db error: {e}")


# ---------- Agents ----------
@api.get("/agents", response_model=List[Agent])
async def list_agents(category: Optional[str] = None, q: Optional[str] = None):
    result = AGENTS
    if category and category.lower() != "all":
        result = [a for a in result if a["category"].lower() == category.lower()]
    if q:
        ql = q.lower()
        result = [a for a in result if ql in a["name"].lower() or ql in a["description"].lower() or ql in a["category"].lower()]
    return result


@api.get("/agents/categories")
async def list_categories():
    cats: dict[str, int] = {}
    for a in AGENTS:
        cats[a["category"]] = cats.get(a["category"], 0) + 1
    return {"total": len(AGENTS), "categories": [{"name": k, "count": v} for k, v in sorted(cats.items())]}


@api.get("/agents/{agent_id}", response_model=Agent)
async def get_agent(agent_id: str):
    for a in AGENTS:
        if a["id"] == agent_id:
            return a
    raise HTTPException(404, "agent not found")


# ---------- Tasks / Kanban / Swarm ----------
@api.post("/tasks", response_model=Task)
async def create_task(body: TaskCreate):
    task = Task(**body.model_dump())
    await db.tasks.insert_one(task.model_dump())
    return task


@api.get("/tasks", response_model=List[Task])
async def list_tasks(status: Optional[str] = None):
    query = {}
    if status:
        query["status"] = status
    docs = await db.tasks.find(query, {"_id": 0}).sort("created_at", -1).to_list(500)
    return docs


@api.patch("/tasks/{task_id}/status", response_model=Task)
async def update_task_status(task_id: str, body: TaskStatusUpdate):
    doc = await db.tasks.find_one({"id": task_id}, {"_id": 0})
    if not doc:
        raise HTTPException(404, "task not found")
    doc["status"] = body.status
    doc["updated_at"] = _now_iso()
    await db.tasks.update_one({"id": task_id}, {"$set": {"status": body.status, "updated_at": doc["updated_at"]}})
    return doc


@api.delete("/tasks/{task_id}")
async def delete_task(task_id: str):
    r = await db.tasks.delete_one({"id": task_id})
    if r.deleted_count == 0:
        raise HTTPException(404, "task not found")
    return {"deleted": task_id}


@api.post("/swarm/execute/{task_id}")
async def swarm_execute(task_id: str):
    """Execute a task through the swarm (Haiku/Sonnet via Emergent LLM key). SSE stream."""
    doc = await db.tasks.find_one({"id": task_id}, {"_id": 0})
    if not doc:
        raise HTTPException(404, "task not found")

    task = Task(**doc)
    provider, model = _model_for_mode(task.mode)

    # Resolve agent context
    agents_in_scope = [a for a in AGENTS if a["id"] in task.agent_ids]
    agent_names = ", ".join(a["name"] for a in agents_in_scope) or "generalist-orchestrator"
    system_message = (
        f"You are the Mission Control swarm orchestrator running the following agents: {agent_names}. "
        f"Respond as a coordinated team, attribute insights to the relevant agent when useful. "
        f"Be terse, high-signal, and structured. Mode: {task.mode.upper()}."
    )

    async def event_stream():
        # Move task to NOW while executing
        await db.tasks.update_one(
            {"id": task_id},
            {"$set": {"status": "now", "updated_at": _now_iso()}},
        )
        yield f"event: status\ndata: now\n\n"

        collected_chunks: list[str] = []
        try:
            from emergentintegrations.llm.chat import LlmChat, UserMessage, TextDelta, StreamDone  # type: ignore

            chat = LlmChat(
                api_key=EMERGENT_LLM_KEY,
                session_id=task_id,
                system_message=system_message,
            ).with_model(provider, model)

            user_message = UserMessage(text=task.prompt)
            async for ev in chat.stream_message(user_message):
                if isinstance(ev, TextDelta):
                    chunk = ev.content
                    collected_chunks.append(chunk)
                    safe = chunk.replace("\n", "\\n")
                    yield f"event: token\ndata: {safe}\n\n"
                elif isinstance(ev, StreamDone):
                    break
        except Exception as e:
            log.exception("swarm execution failed")
            err = f"[swarm-error] {type(e).__name__}: {e}"
            collected_chunks.append(err)
            yield f"event: error\ndata: {err}\n\n"

        full = "".join(collected_chunks)
        redacted_full = redact(full)
        await db.tasks.update_one(
            {"id": task_id},
            {"$set": {
                "status": "done",
                "result": full,
                "result_redacted": redacted_full,
                "updated_at": _now_iso(),
            }},
        )
        yield f"event: status\ndata: done\n\n"
        yield f"event: complete\ndata: ok\n\n"

    return StreamingResponse(
        event_stream(),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
    )


# ---------- Charity Ledger ----------
@api.post("/charity/entries", response_model=LedgerEntry)
async def create_ledger_entry(body: LedgerEntryCreate):
    charity = round(body.amount * 0.10, 2)
    entry = LedgerEntry(
        description=body.description,
        amount=body.amount,
        charity_amount=charity,
        source=body.source,
    )
    await db.ledger.insert_one(entry.model_dump())
    return entry


@api.get("/charity/entries", response_model=List[LedgerEntry])
async def list_ledger_entries():
    docs = await db.ledger.find({}, {"_id": 0}).sort("timestamp", -1).to_list(1000)
    return docs


@api.get("/charity/summary")
async def charity_summary():
    docs = await db.ledger.find({}, {"_id": 0}).to_list(1000)
    gross = sum(d["amount"] for d in docs)
    charity = sum(d["charity_amount"] for d in docs)
    return {
        "gross_total": round(gross, 2),
        "charity_total": round(charity, 2),
        "net_total": round(gross - charity, 2),
        "entry_count": len(docs),
        "charity_rate": 0.10,
    }


# ---------- Compliance ----------
@api.post("/compliance/verify", response_model=ComplianceRecord)
async def verify_compliance(body: ComplianceCreate):
    try:
        dob = datetime.fromisoformat(body.dob).date()
    except ValueError:
        raise HTTPException(400, "invalid dob format, expected YYYY-MM-DD")
    today = datetime.now(timezone.utc).date()
    age = today.year - dob.year - ((today.month, today.day) < (dob.month, dob.day))
    if age < 18:
        raise HTTPException(403, "age verification failed: 18+ required")
    if not body.tos_accepted:
        raise HTTPException(400, "terms of service must be accepted")
    record = ComplianceRecord(dob=body.dob, age_confirmed=True, tos_accepted=True)
    await db.compliance.insert_one(record.model_dump())
    return record


@api.get("/compliance/status")
async def compliance_status():
    count = await db.compliance.count_documents({})
    latest = await db.compliance.find_one({}, {"_id": 0}, sort=[("timestamp", -1)])
    return {"total_verified": count, "latest": latest}


# ---------- Game Hooks (Dream Online MMORPG) ----------
class GameMemoryPing(BaseModel):
    npc_id: str
    provider: Literal["gemineye", "openaeye"] = "gemineye"
    context: str = ""


@api.post("/game/memory/ping")
async def game_memory_ping(body: GameMemoryPing):
    """Placeholder integration point for Dream Online MMORPG NPC memory."""
    return {
        "npc_id": body.npc_id,
        "provider": body.provider,
        "status": "primed",
        "note": "Integration hook ready. Wire GEMinEYE (Gemini) or OpenAEYE (OpenAI) here.",
        "timestamp": _now_iso(),
    }


@api.get("/game/status")
async def game_status():
    return {
        "game": "Dream Online MMORPG",
        "hooks": ["gemineye:gemini-3.1-pro-preview", "openaeye:gpt-5.4"],
        "state": "prepped",
    }


# ---------- Stream / OmniRoute meta ----------
@api.get("/stream/config")
async def stream_config():
    return {
        "omniroute_port": 20128,
        "redacted_mode_default": True,
        "viewer_safe_topics": ["kanban", "agents", "charity_summary"],
        "hashtag": "#FORTHEKiDS",
    }


# ---------- Register ----------
app.include_router(api)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get("CORS_ORIGINS", "*").split(","),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
async def startup():
    log.info(f"Mission Control v5 online | {len(AGENTS)} agents | key={'set' if EMERGENT_LLM_KEY else 'MISSING'}")


@app.on_event("shutdown")
async def shutdown():
    client.close()
