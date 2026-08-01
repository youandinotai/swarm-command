"""Mission Control v5 backend API tests."""
import os
import time
import pytest
import requests
from datetime import date

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "").rstrip("/")
if not BASE_URL:
    # fallback: read frontend .env
    with open("/app/frontend/.env") as f:
        for line in f:
            if line.startswith("REACT_APP_BACKEND_URL="):
                BASE_URL = line.split("=", 1)[1].strip().rstrip("/")

API = f"{BASE_URL}/api"


@pytest.fixture(scope="session")
def s():
    return requests.Session()


# ---------- Root / metadata ----------
def test_root_metadata(s):
    r = s.get(f"{API}/")
    assert r.status_code == 200
    data = r.json()
    assert data["agents"] == 148
    assert data["status"] == "operational"
    assert "Mission Control" in data["service"]


# ---------- Agents ----------
def test_list_agents(s):
    r = s.get(f"{API}/agents")
    assert r.status_code == 200
    agents = r.json()
    assert len(agents) == 148
    assert all("id" in a and "name" in a and "category" in a for a in agents)


def test_agents_category_filter(s):
    r = s.get(f"{API}/agents", params={"category": "Engineering"})
    assert r.status_code == 200
    agents = r.json()
    assert len(agents) == 14
    assert all(a["category"] == "Engineering" for a in agents)


def test_agents_search_query(s):
    r = s.get(f"{API}/agents", params={"q": "frontend"})
    assert r.status_code == 200
    agents = r.json()
    assert len(agents) >= 1
    assert any("frontend" in a["name"].lower() for a in agents)


def test_agents_categories(s):
    r = s.get(f"{API}/agents/categories")
    assert r.status_code == 200
    data = r.json()
    assert data["total"] == 148
    assert len(data["categories"]) == 16
    counts_sum = sum(c["count"] for c in data["categories"])
    assert counts_sum == 148


def test_agent_by_id(s):
    r = s.get(f"{API}/agents/eng-01")
    assert r.status_code == 200
    assert r.json()["id"] == "eng-01"
    assert r.json()["name"] == "frontend-developer"


def test_agent_not_found(s):
    r = s.get(f"{API}/agents/does-not-exist")
    assert r.status_code == 404


# ---------- Compliance ----------
def test_compliance_valid(s):
    r = s.post(f"{API}/compliance/verify", json={"dob": "1990-01-01", "tos_accepted": True})
    assert r.status_code == 200
    data = r.json()
    assert data["age_confirmed"] is True
    assert data["tos_accepted"] is True


def test_compliance_underage(s):
    today = date.today()
    dob = f"{today.year - 5}-01-01"
    r = s.post(f"{API}/compliance/verify", json={"dob": dob, "tos_accepted": True})
    assert r.status_code == 403


def test_compliance_no_tos(s):
    r = s.post(f"{API}/compliance/verify", json={"dob": "1990-01-01", "tos_accepted": False})
    assert r.status_code == 400


# ---------- Charity Ledger ----------
def test_charity_entry_creation(s):
    r = s.post(f"{API}/charity/entries", json={"description": "TEST_charity_entry", "amount": 100.0})
    assert r.status_code == 200
    data = r.json()
    assert data["amount"] == 100.0
    assert data["charity_amount"] == 10.0
    assert "id" in data


def test_charity_summary(s):
    # Create an entry
    s.post(f"{API}/charity/entries", json={"description": "TEST_summary_a", "amount": 50.0})
    r = s.get(f"{API}/charity/summary")
    assert r.status_code == 200
    data = r.json()
    assert data["gross_total"] >= 50.0
    assert data["charity_total"] >= 5.0
    assert abs(data["gross_total"] - data["charity_total"] - data["net_total"]) < 0.01
    assert data["charity_rate"] == 0.10
    assert data["entry_count"] >= 1


# ---------- Tasks / Kanban ----------
@pytest.fixture(scope="module")
def created_task():
    r = requests.post(f"{API}/tasks", json={
        "title": "TEST_kanban_task",
        "prompt": "Say hello in one word",
        "mode": "speed",
    })
    assert r.status_code == 200
    return r.json()


def test_task_creation_defaults(created_task):
    assert created_task["status"] == "next"
    assert created_task["mode"] == "speed"
    assert "id" in created_task


def test_list_tasks(s, created_task):
    r = s.get(f"{API}/tasks")
    assert r.status_code == 200
    tasks = r.json()
    assert any(t["id"] == created_task["id"] for t in tasks)


def test_task_status_update(s, created_task):
    r = s.patch(f"{API}/tasks/{created_task['id']}/status", json={"status": "blocked"})
    assert r.status_code == 200
    assert r.json()["status"] == "blocked"


def test_task_delete(s):
    # create a throwaway
    c = s.post(f"{API}/tasks", json={"title": "TEST_del", "prompt": "x"}).json()
    r = s.delete(f"{API}/tasks/{c['id']}")
    assert r.status_code == 200
    r2 = s.patch(f"{API}/tasks/{c['id']}/status", json={"status": "done"})
    assert r2.status_code == 404


# ---------- Game hooks ----------
def test_game_memory_ping_gemineye(s):
    r = s.post(f"{API}/game/memory/ping", json={"npc_id": "TEST_npc1", "provider": "gemineye"})
    assert r.status_code == 200
    data = r.json()
    assert data["status"] == "primed"
    assert data["provider"] == "gemineye"


def test_game_memory_ping_openaeye(s):
    r = s.post(f"{API}/game/memory/ping", json={"npc_id": "TEST_npc2", "provider": "openaeye"})
    assert r.status_code == 200
    assert r.json()["provider"] == "openaeye"


# ---------- Stream config ----------
def test_stream_config(s):
    r = s.get(f"{API}/stream/config")
    assert r.status_code == 200
    assert r.json()["omniroute_port"] == 20128


# ---------- Swarm execute (SSE, best-effort) ----------
def test_swarm_execute_sse(s):
    """Test SSE endpoint returns stream and marks task done."""
    task = s.post(f"{API}/tasks", json={
        "title": "TEST_swarm",
        "prompt": "Say hello in one word",
        "mode": "speed",
    }).json()
    tid = task["id"]

    r = s.post(f"{API}/swarm/execute/{tid}", stream=True, timeout=60)
    assert r.status_code == 200
    ctype = r.headers.get("content-type", "")
    assert "text/event-stream" in ctype

    events = []
    start = time.time()
    for raw in r.iter_lines(decode_unicode=True):
        if raw:
            events.append(raw)
        if time.time() - start > 45:
            break
        # break when we see complete event
        if any("event: complete" in e for e in events[-5:]):
            break
    r.close()

    body = "\n".join(events)
    print("SSE body sample:", body[:500])
    # Endpoint should have opened stream and either completed OR errored gracefully
    assert "event:" in body

    # Give backend a moment then check task state
    time.sleep(1)
    got = s.get(f"{API}/tasks").json()
    match = next((t for t in got if t["id"] == tid), None)
    assert match is not None
    # Should be done (or at least changed from 'next')
    assert match["status"] in ("done", "now"), f"unexpected status {match['status']}"
