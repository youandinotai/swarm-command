import React, { useEffect, useState } from "react";
import {
    listLedger,
    charitySummary,
    createLedgerEntry,
} from "@/lib/api";
import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    Area,
    AreaChart,
} from "recharts";
import { Heart, Plus } from "lucide-react";
import { toast } from "sonner";

export default function CharityLedger() {
    const [entries, setEntries] = useState([]);
    const [summary, setSummary] = useState({
        gross_total: 0,
        charity_total: 0,
        net_total: 0,
        entry_count: 0,
        charity_rate: 0.1,
    });
    const [desc, setDesc] = useState("");
    const [amt, setAmt] = useState("");

    const refresh = async () => {
        try {
            const [e, s] = await Promise.all([
                listLedger(),
                charitySummary(),
            ]);
            setEntries(e);
            setSummary(s);
        } catch (err) {
            /* noop */
        }
    };

    useEffect(() => {
        refresh();
        const iv = setInterval(refresh, 8000);
        return () => clearInterval(iv);
    }, []);

    const add = async (e) => {
        e.preventDefault();
        const val = parseFloat(amt);
        if (!desc.trim() || !val || val <= 0) {
            toast.error("Enter a description and positive amount.");
            return;
        }
        try {
            await createLedgerEntry({
                description: desc.trim(),
                amount: val,
                source: "manual",
            });
            setDesc("");
            setAmt("");
            toast.success("Ledger entry recorded.");
            refresh();
        } catch (err) {
            toast.error("Insert failed.");
        }
    };

    // Build chart data: cumulative charity over time
    const chartData = (() => {
        const sorted = [...entries].sort(
            (a, b) => new Date(a.timestamp) - new Date(b.timestamp),
        );
        let running = 0;
        return sorted.map((e, i) => {
            running += e.charity_amount;
            return {
                i: i + 1,
                charity: parseFloat(running.toFixed(2)),
                label: new Date(e.timestamp).toLocaleDateString(),
            };
        });
    })();

    return (
        <section
            className="border-b border-zinc-800"
            data-testid="charity-ledger-section"
        >
            <div className="max-w-[1600px] mx-auto px-8 py-10">
                <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
                    <div>
                        <div className="mono text-xs text-cyan-400 tracking-widest">
                            LEDGER / 04
                        </div>
                        <h2 className="font-display text-4xl md:text-5xl mt-2 tracking-tight">
                            10% #FORTHEKiDS
                        </h2>
                        <p className="text-zinc-500 mt-2 text-sm max-w-xl">
                            Every transaction auto-allocates 10% to the Sunday
                            charity bucket. Public, immutable, viewer-visible.
                        </p>
                    </div>
                    <div className="mono text-xs text-zinc-500 flex items-center gap-2">
                        <Heart size={14} strokeWidth={1.5} className="text-cyan-400" />
                        RATE{" "}
                        <span className="text-cyan-400">
                            {(summary.charity_rate * 100).toFixed(0)}%
                        </span>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-[1px] bg-zinc-800 border border-zinc-800 mb-6">
                    <Stat label="GROSS" value={`$${summary.gross_total.toFixed(2)}`} testId="stat-gross" />
                    <Stat label="CHARITY POOL" value={`$${summary.charity_total.toFixed(2)}`} accent testId="stat-charity" />
                    <Stat label="NET" value={`$${summary.net_total.toFixed(2)}`} testId="stat-net" />
                    <Stat label="ENTRIES" value={summary.entry_count} testId="stat-entries" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-[1px] bg-zinc-800 border border-zinc-800">
                    {/* Chart */}
                    <div className="bg-[#0d0d0d] p-6">
                        <div className="mono text-[10px] uppercase tracking-widest text-zinc-500 mb-3">
                            Cumulative charity ($)
                        </div>
                        <div className="h-[280px]">
                            {chartData.length === 0 ? (
                                <div className="h-full flex items-center justify-center mono text-xs text-zinc-600 border border-dashed border-zinc-800">
                                    NO DATA · ADD FIRST ENTRY
                                </div>
                            ) : (
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={chartData}>
                                        <defs>
                                            <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="0%" stopColor="#00F0FF" stopOpacity={0.4} />
                                                <stop offset="100%" stopColor="#00F0FF" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid stroke="#1f1f22" strokeDasharray="2 4" />
                                        <XAxis dataKey="i" stroke="#52525b" tick={{ fontSize: 10, fontFamily: "JetBrains Mono" }} />
                                        <YAxis stroke="#52525b" tick={{ fontSize: 10, fontFamily: "JetBrains Mono" }} />
                                        <Tooltip
                                            contentStyle={{
                                                background: "#0a0a0a",
                                                border: "1px solid #27272a",
                                                fontFamily: "JetBrains Mono",
                                                fontSize: 11,
                                            }}
                                        />
                                        <Area
                                            type="monotone"
                                            dataKey="charity"
                                            stroke="#00F0FF"
                                            fill="url(#grad)"
                                            strokeWidth={1.5}
                                        />
                                    </AreaChart>
                                </ResponsiveContainer>
                            )}
                        </div>
                    </div>

                    {/* Form + entries */}
                    <div className="bg-[#0d0d0d] p-6">
                        <form onSubmit={add} className="space-y-3 mb-6">
                            <input
                                data-testid="ledger-desc-input"
                                value={desc}
                                onChange={(e) => setDesc(e.target.value)}
                                placeholder="entry description…"
                                className="w-full bg-transparent border border-zinc-800 focus:border-cyan-400 outline-none px-3 py-2 mono text-xs"
                            />
                            <div className="flex gap-2">
                                <input
                                    data-testid="ledger-amt-input"
                                    value={amt}
                                    onChange={(e) => setAmt(e.target.value)}
                                    placeholder="amount USD"
                                    type="number"
                                    step="0.01"
                                    className="flex-1 bg-transparent border border-zinc-800 focus:border-cyan-400 outline-none px-3 py-2 mono text-xs"
                                />
                                <button
                                    data-testid="ledger-add-btn"
                                    type="submit"
                                    className="bg-cyan-400 hover:bg-cyan-300 text-black mono text-[10px] uppercase tracking-widest px-4 py-2 flex items-center gap-1"
                                >
                                    <Plus size={12} strokeWidth={2} /> Add
                                </button>
                            </div>
                        </form>
                        <div className="mono text-[10px] uppercase tracking-widest text-zinc-500 mb-2">
                            Recent entries
                        </div>
                        <div className="max-h-[220px] overflow-y-auto -mx-2">
                            {entries.slice(0, 20).map((e) => (
                                <div
                                    key={e.id}
                                    data-testid={`ledger-entry-${e.id}`}
                                    className="flex items-center justify-between px-2 py-2 border-b border-zinc-900 hover:bg-zinc-900/30"
                                >
                                    <div className="min-w-0 flex-1 pr-3">
                                        <div className="text-xs text-white truncate">
                                            {e.description}
                                        </div>
                                        <div className="mono text-[10px] text-zinc-500">
                                            {new Date(e.timestamp).toLocaleString()} · {e.source}
                                        </div>
                                    </div>
                                    <div className="text-right shrink-0">
                                        <div className="mono text-xs text-white">
                                            ${e.amount.toFixed(2)}
                                        </div>
                                        <div className="mono text-[10px] text-cyan-400">
                                            +${e.charity_amount.toFixed(2)}
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {entries.length === 0 && (
                                <div className="mono text-[10px] text-zinc-700 py-8 text-center border border-dashed border-zinc-900">
                                    · NO ENTRIES YET ·
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function Stat({ label, value, accent, testId }) {
    return (
        <div className="bg-[#0d0d0d] p-6" data-testid={testId}>
            <div className="mono text-[10px] uppercase tracking-widest text-zinc-500">
                {label}
            </div>
            <div
                className={`font-display text-3xl mt-2 ${accent ? "text-cyan-400" : "text-white"}`}
            >
                {value}
            </div>
        </div>
    );
}
