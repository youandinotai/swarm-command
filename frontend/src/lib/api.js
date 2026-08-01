import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

export const api = axios.create({
    baseURL: API,
    headers: { "Content-Type": "application/json" },
    timeout: 30000,
});

export const listAgents = (params = {}) =>
    api.get("/agents", { params }).then((r) => r.data);
export const listCategories = () =>
    api.get("/agents/categories").then((r) => r.data);
export const listTasks = (status) =>
    api
        .get("/tasks", { params: status ? { status } : {} })
        .then((r) => r.data);
export const createTask = (body) =>
    api.post("/tasks", body).then((r) => r.data);
export const updateTaskStatus = (id, status) =>
    api.patch(`/tasks/${id}/status`, { status }).then((r) => r.data);
export const deleteTask = (id) =>
    api.delete(`/tasks/${id}`).then((r) => r.data);
export const listLedger = () =>
    api.get("/charity/entries").then((r) => r.data);
export const createLedgerEntry = (body) =>
    api.post("/charity/entries", body).then((r) => r.data);
export const charitySummary = () =>
    api.get("/charity/summary").then((r) => r.data);
export const verifyCompliance = (dob) =>
    api
        .post("/compliance/verify", { dob, tos_accepted: true })
        .then((r) => r.data);
export const streamConfig = () =>
    api.get("/stream/config").then((r) => r.data);
export const gameStatus = () => api.get("/game/status").then((r) => r.data);
export const gamePing = (body) =>
    api.post("/game/memory/ping", body).then((r) => r.data);

// SSE streaming helper for swarm execute
export const streamSwarmExecute = (taskId, handlers) => {
    const url = `${API}/swarm/execute/${taskId}`;
    const controller = new AbortController();
    (async () => {
        try {
            const res = await fetch(url, {
                method: "POST",
                signal: controller.signal,
            });
            const reader = res.body.getReader();
            const decoder = new TextDecoder();
            let buf = "";
            while (true) {
                const { done, value } = await reader.read();
                if (done) break;
                buf += decoder.decode(value, { stream: true });
                const events = buf.split("\n\n");
                buf = events.pop() || "";
                for (const ev of events) {
                    const lines = ev.split("\n");
                    const eventLine = lines.find((l) =>
                        l.startsWith("event:"),
                    );
                    const dataLine = lines.find((l) => l.startsWith("data:"));
                    if (!eventLine || !dataLine) continue;
                    const type = eventLine.slice(6).trim();
                    const data = dataLine.slice(5).replace(/^ /, "");
                    if (type === "token") handlers.onToken?.(data);
                    else if (type === "status") handlers.onStatus?.(data);
                    else if (type === "error") handlers.onError?.(data);
                    else if (type === "complete") handlers.onComplete?.();
                }
            }
        } catch (e) {
            if (e.name !== "AbortError") handlers.onError?.(String(e));
        }
    })();
    return () => controller.abort();
};
