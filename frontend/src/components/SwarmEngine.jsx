import React, { useState } from "react";
import {
    createTask,
    streamSwarmExecute,
    createLedgerEntry,
} from "@/lib/api";
import { Play, Square, Sparkles, Gauge } from "lucide-react";
import { toast } from "sonner";

export default function SwarmEngine({
    selectedAgents,
    redacted,
    onTaskCreated,
    onTaskUpdated,
}) {
    const [title, setTitle] = useState("");
    const [prompt, setPrompt] = useState("");
    const [mode, setMode] = useState("speed"); // 'speed' | 'reasoning'
    const [output, setOutput] = useState("");
    const [running, setRunning] = useState(false);
    const [taskId, setTaskId] = useState(null);
    const [abortFn, setAbortFn] = useState(null);

    const redactClient = (t) =>
        (t || "").replace(/(fuck|shit|bitch|damn)/gi, (m) => "█".repeat(m.length));

    const run = async () => {
        if (!title.trim() || !prompt.trim()) {
            toast.error("Title and prompt required.");
            return;
        }
        setOutput("");
        setRunning(true);
        try {
            const task = await createTask({
                title: title.trim(),
                prompt: prompt.trim(),
                agent_ids: selectedAgents,
                mode,
                redacted,
            });
            setTaskId(task.id);
            onTaskCreated?.(task);

            // Log a small ledger entry to fund the charity bucket per execution
            const cost = mode === "reasoning" ? 0.5 : 0.05;
            try {
                await createLedgerEntry({
                    description: `Swarm run: ${task.title} (${mode})`,
                    amount: cost,
                    source: "swarm",
                });
            } catch (e) {
                /* non-fatal */
            }

            const abort = streamSwarmExecute(task.id, {
                onToken: (t) => {
                    const decoded = t.replace(/\\n/g, "\n");
                    setOutput((prev) =>
                        prev + (redacted ? redactClient(decoded) : decoded),
                    );
                },
                onStatus: (s) => onTaskUpdated?.({ id: task.id, status: s }),
                onError: (e) => {
                    setOutput((prev) => prev + `\n[ERROR] ${e}\n`);
                    toast.error("Swarm error — see console output.");
                },
                onComplete: () => {
                    setRunning(false);
                    setAbortFn(null);
                    toast.success("Swarm run complete.");
                    onTaskUpdated?.({ id: task.id, status: "done" });
                },
            });
            setAbortFn(() => abort);
        } catch (e) {
            toast.error("Failed to submit task.");
            setRunning(false);
        }
    };

    const stop = () => {
        abortFn?.();
        setAbortFn(null);
        setRunning(false);
        toast.info("Stream aborted.");
    };

    return (
        <section
            className="border-b border-zinc-800"
            data-testid="swarm-engine-section"
        >
            <div className="max-w-[1600px] mx-auto px-8 py-10">
                <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
                    <div>
                        <div className="mono text-xs text-cyan-400 tracking-widest">
                            ENGINE / 02
                        </div>
                        <h2 className="font-display text-4xl md:text-5xl mt-2 tracking-tight">
                            3.5 SWARM ENGINE
                        </h2>
                        <p className="text-zinc-500 mt-2 text-sm max-w-xl">
                            Route tasks through Claude Haiku (speed) or Sonnet
                            (reasoning) via OmniRoute :20128. Redacted mode
                            makes output viewer-safe for live streams.
                        </p>
                    </div>
                    <div className="mono text-xs text-zinc-500">
                        AGENTS DEPLOYED{" "}
                        <span className="text-cyan-400">
                            {selectedAgents.length}
                        </span>{" "}
                        · MODE{" "}
                        <span className="text-white">{mode.toUpperCase()}</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-[1px] bg-zinc-800 border border-zinc-800">
                    {/* Form */}
                    <div className="bg-[#0d0d0d] p-6 space-y-5">
                        <div>
                            <div className="mono text-[10px] uppercase tracking-widest text-zinc-500 mb-2">
                                Task Title
                            </div>
                            <input
                                data-testid="swarm-title-input"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="e.g. Draft launch narrative for #FORTHEKiDS charity stream"
                                className="w-full bg-transparent border border-zinc-800 focus:border-cyan-400 outline-none px-3 py-2 mono text-sm"
                            />
                        </div>
                        <div>
                            <div className="mono text-[10px] uppercase tracking-widest text-zinc-500 mb-2">
                                Prompt
                            </div>
                            <textarea
                                data-testid="swarm-prompt-input"
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                rows={6}
                                placeholder="Brief the swarm. Be specific — mention deliverables, tone, and constraints."
                                className="w-full bg-transparent border border-zinc-800 focus:border-cyan-400 outline-none px-3 py-2 mono text-sm resize-none"
                            />
                        </div>

                        <div>
                            <div className="mono text-[10px] uppercase tracking-widest text-zinc-500 mb-2">
                                Model Mode
                            </div>
                            <div className="grid grid-cols-2 gap-[1px] bg-zinc-800 border border-zinc-800">
                                <button
                                    data-testid="mode-speed-btn"
                                    onClick={() => setMode("speed")}
                                    className={`px-4 py-4 flex items-center gap-3 transition-colors ${mode === "speed" ? "bg-cyan-400 text-black" : "bg-[#0d0d0d] text-zinc-300 hover:bg-zinc-900"}`}
                                >
                                    <Gauge size={16} strokeWidth={1.5} />
                                    <div className="text-left">
                                        <div className="mono text-xs uppercase tracking-widest">
                                            Speed
                                        </div>
                                        <div className="text-[10px] opacity-70">
                                            Claude 3.5 Haiku
                                        </div>
                                    </div>
                                </button>
                                <button
                                    data-testid="mode-reasoning-btn"
                                    onClick={() => setMode("reasoning")}
                                    className={`px-4 py-4 flex items-center gap-3 transition-colors ${mode === "reasoning" ? "bg-cyan-400 text-black" : "bg-[#0d0d0d] text-zinc-300 hover:bg-zinc-900"}`}
                                >
                                    <Sparkles size={16} strokeWidth={1.5} />
                                    <div className="text-left">
                                        <div className="mono text-xs uppercase tracking-widest">
                                            Reasoning
                                        </div>
                                        <div className="text-[10px] opacity-70">
                                            Claude 3.5 Sonnet
                                        </div>
                                    </div>
                                </button>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 pt-2">
                            {!running ? (
                                <button
                                    data-testid="swarm-run-btn"
                                    onClick={run}
                                    className="flex items-center gap-2 bg-cyan-400 hover:bg-cyan-300 text-black mono text-xs uppercase tracking-widest px-6 py-3 border-0"
                                >
                                    <Play size={14} strokeWidth={2} />
                                    Execute Swarm
                                </button>
                            ) : (
                                <button
                                    data-testid="swarm-stop-btn"
                                    onClick={stop}
                                    className="flex items-center gap-2 bg-red-500 hover:bg-red-400 text-black mono text-xs uppercase tracking-widest px-6 py-3 border-0"
                                >
                                    <Square size={14} strokeWidth={2} />
                                    Abort
                                </button>
                            )}
                            {running && (
                                <span className="mono text-[10px] text-cyan-400 flex items-center gap-2">
                                    <span className="pulse-dot h-2 w-2 bg-cyan-400" />
                                    STREAMING…
                                </span>
                            )}
                            {taskId && (
                                <span className="mono text-[10px] text-zinc-500 ml-auto">
                                    ID {taskId.slice(0, 8)}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Console */}
                    <div className="bg-black p-6 relative">
                        <div className="flex items-center justify-between mb-3">
                            <div className="mono text-[10px] uppercase tracking-widest text-zinc-500">
                                Console / stream output {redacted && "· REDACTED"}
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="h-2 w-2 bg-emerald-400" />
                                <span className="h-2 w-2 bg-amber-400" />
                                <span className="h-2 w-2 bg-red-500" />
                            </div>
                        </div>
                        <div
                            data-testid="swarm-output"
                            className="mono text-[13px] leading-relaxed whitespace-pre-wrap text-emerald-300 h-[380px] overflow-y-auto p-4 bg-[#050505] border border-zinc-900"
                        >
                            {output ||
                                "> waiting for swarm dispatch…\n> select agents · write prompt · execute\n"}
                            {running && <span className="pulse-dot">▍</span>}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
