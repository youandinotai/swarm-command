import React, { useEffect, useState } from "react";
import { gameStatus, gamePing } from "@/lib/api";
import { Gamepad2, Brain } from "lucide-react";
import { toast } from "sonner";

export default function GameHooks() {
    const [status, setStatus] = useState(null);
    const [npcId, setNpcId] = useState("npc-guardian-01");
    const [provider, setProvider] = useState("gemineye");
    const [busy, setBusy] = useState(false);
    const [log, setLog] = useState([]);

    useEffect(() => {
        gameStatus().then(setStatus).catch(() => {});
    }, []);

    const ping = async () => {
        setBusy(true);
        try {
            const r = await gamePing({
                npc_id: npcId,
                provider,
                context: `stream-linked ping @ ${new Date().toISOString()}`,
            });
            setLog((prev) => [r, ...prev].slice(0, 6));
            toast.success(`${provider.toUpperCase()} primed.`);
        } catch (e) {
            toast.error("Ping failed.");
        } finally {
            setBusy(false);
        }
    };

    return (
        <section
            className="border-b border-zinc-800"
            data-testid="game-hooks-section"
        >
            <div className="max-w-[1600px] mx-auto px-8 py-10">
                <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
                    <div>
                        <div className="mono text-xs text-cyan-400 tracking-widest">
                            GAME / 05
                        </div>
                        <h2 className="font-display text-4xl md:text-5xl mt-2 tracking-tight">
                            DREAM ONLINE MMORPG
                        </h2>
                        <p className="text-zinc-500 mt-2 text-sm max-w-xl">
                            Memory-backed NPC integration hooks. GEMinEYE
                            (Gemini) and OpenAEYE (OpenAI) are prepped — wire
                            production endpoints when ready.
                        </p>
                    </div>
                    <Gamepad2 size={28} strokeWidth={1.2} className="text-cyan-400" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-[1px] bg-zinc-800 border border-zinc-800">
                    <div className="bg-[#0d0d0d] p-6 space-y-5">
                        <div>
                            <div className="mono text-[10px] uppercase tracking-widest text-zinc-500 mb-2">
                                NPC ID
                            </div>
                            <input
                                data-testid="game-npc-input"
                                value={npcId}
                                onChange={(e) => setNpcId(e.target.value)}
                                className="w-full bg-transparent border border-zinc-800 focus:border-cyan-400 outline-none px-3 py-2 mono text-sm"
                            />
                        </div>
                        <div>
                            <div className="mono text-[10px] uppercase tracking-widest text-zinc-500 mb-2">
                                Memory Provider
                            </div>
                            <div className="grid grid-cols-2 gap-[1px] bg-zinc-800 border border-zinc-800">
                                <button
                                    data-testid="game-provider-gemineye"
                                    onClick={() => setProvider("gemineye")}
                                    className={`px-4 py-3 mono text-xs uppercase tracking-widest transition-colors ${provider === "gemineye" ? "bg-cyan-400 text-black" : "bg-[#0d0d0d] text-zinc-300 hover:bg-zinc-900"}`}
                                >
                                    GEMinEYE
                                </button>
                                <button
                                    data-testid="game-provider-openaeye"
                                    onClick={() => setProvider("openaeye")}
                                    className={`px-4 py-3 mono text-xs uppercase tracking-widest transition-colors ${provider === "openaeye" ? "bg-cyan-400 text-black" : "bg-[#0d0d0d] text-zinc-300 hover:bg-zinc-900"}`}
                                >
                                    OpenAEYE
                                </button>
                            </div>
                        </div>
                        <button
                            data-testid="game-ping-btn"
                            onClick={ping}
                            disabled={busy}
                            className="w-full flex items-center justify-center gap-2 bg-cyan-400 hover:bg-cyan-300 text-black mono text-xs uppercase tracking-widest py-3 disabled:opacity-50"
                        >
                            <Brain size={14} strokeWidth={2} />
                            {busy ? "Priming…" : "Prime NPC Memory"}
                        </button>
                        {status && (
                            <div className="mono text-[10px] text-zinc-500 border border-zinc-800 p-3 space-y-1">
                                <div>
                                    GAME:{" "}
                                    <span className="text-white">
                                        {status.game}
                                    </span>
                                </div>
                                <div>
                                    STATE:{" "}
                                    <span className="text-emerald-400">
                                        {status.state}
                                    </span>
                                </div>
                                {status.hooks?.map((h, i) => (
                                    <div key={i}>· {h}</div>
                                ))}
                            </div>
                        )}
                    </div>
                    <div className="bg-black p-6">
                        <div className="mono text-[10px] uppercase tracking-widest text-zinc-500 mb-3">
                            Integration event log
                        </div>
                        <div className="mono text-[11px] leading-relaxed text-emerald-300 space-y-2 max-h-[300px] overflow-y-auto">
                            {log.length === 0 && (
                                <div className="text-zinc-600">
                                    &gt; awaiting ping…
                                </div>
                            )}
                            {log.map((r, i) => (
                                <div
                                    key={i}
                                    className="stream-in border-l border-cyan-400 pl-3"
                                >
                                    <div className="text-cyan-400">
                                        &gt; {r.provider.toUpperCase()} · {r.npc_id}
                                    </div>
                                    <div className="text-zinc-400">
                                        {r.note}
                                    </div>
                                    <div className="text-zinc-600">
                                        {r.timestamp}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
