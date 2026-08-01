import React, { useEffect, useMemo, useState } from "react";
import { listAgents, listCategories } from "@/lib/api";
import { Search } from "lucide-react";

export default function AgentLibrary({ selected, setSelected }) {
    const [agents, setAgents] = useState([]);
    const [cats, setCats] = useState({ total: 0, categories: [] });
    const [q, setQ] = useState("");
    const [cat, setCat] = useState("all");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        (async () => {
            try {
                const [a, c] = await Promise.all([
                    listAgents(),
                    listCategories(),
                ]);
                setAgents(a);
                setCats(c);
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    const filtered = useMemo(() => {
        return agents.filter((a) => {
            const matchCat = cat === "all" || a.category === cat;
            const ql = q.trim().toLowerCase();
            const matchQ =
                !ql ||
                a.name.toLowerCase().includes(ql) ||
                a.description.toLowerCase().includes(ql) ||
                a.category.toLowerCase().includes(ql);
            return matchCat && matchQ;
        });
    }, [agents, q, cat]);

    const toggle = (id) => {
        setSelected((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
        );
    };

    return (
        <section
            className="border-b border-zinc-800"
            data-testid="agent-library-section"
        >
            <div className="max-w-[1600px] mx-auto px-8 py-10">
                <div className="flex items-end justify-between mb-8 gap-6 flex-wrap">
                    <div>
                        <div className="mono text-xs text-cyan-400 tracking-widest">
                            LIBRARY / 01
                        </div>
                        <h2 className="font-display text-4xl md:text-5xl mt-2 tracking-tight">
                            {cats.total || "…"} SPECIALIZED AGENTS
                        </h2>
                        <p className="text-zinc-500 mt-2 text-sm max-w-xl">
                            Every discipline the studio can deploy. Select one
                            or several, then feed them into the Swarm Engine.
                        </p>
                    </div>
                    <div className="mono text-xs text-zinc-500 flex items-center gap-4">
                        <div>
                            SELECTED{" "}
                            <span className="text-cyan-400">
                                {selected.length}
                            </span>
                        </div>
                        <div>
                            SHOWING{" "}
                            <span className="text-white">
                                {filtered.length}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8">
                    {/* Sidebar filters */}
                    <aside className="border border-zinc-800 bg-[#0d0d0d] p-4">
                        <div className="relative mb-4">
                            <Search
                                size={14}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500"
                            />
                            <input
                                data-testid="agent-search-input"
                                value={q}
                                onChange={(e) => setQ(e.target.value)}
                                placeholder="search agents…"
                                className="w-full bg-transparent border border-zinc-800 focus:border-cyan-400 outline-none pl-9 pr-3 py-2 mono text-xs text-white"
                            />
                        </div>
                        <div className="mono text-[10px] uppercase tracking-widest text-zinc-500 mb-2 px-1">
                            Categories
                        </div>
                        <div className="max-h-[520px] overflow-y-auto -mx-1">
                            <button
                                data-testid="filter-cat-all"
                                onClick={() => setCat("all")}
                                className={`w-full flex items-center justify-between px-3 py-2 mono text-xs transition-colors ${
                                    cat === "all"
                                        ? "bg-cyan-400/10 text-cyan-400"
                                        : "text-zinc-400 hover:bg-zinc-900"
                                }`}
                            >
                                <span>All</span>
                                <span className="text-zinc-500">
                                    {cats.total}
                                </span>
                            </button>
                            {cats.categories.map((c) => (
                                <button
                                    key={c.name}
                                    data-testid={`filter-cat-${c.name.toLowerCase().replace(/\s+/g, "-")}`}
                                    onClick={() => setCat(c.name)}
                                    className={`w-full flex items-center justify-between px-3 py-2 mono text-xs transition-colors ${
                                        cat === c.name
                                            ? "bg-cyan-400/10 text-cyan-400"
                                            : "text-zinc-400 hover:bg-zinc-900"
                                    }`}
                                >
                                    <span>{c.name}</span>
                                    <span className="text-zinc-500">
                                        {c.count}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </aside>

                    {/* Cards grid */}
                    <div>
                        {loading ? (
                            <div className="mono text-xs text-zinc-500">
                                Loading agents…
                            </div>
                        ) : filtered.length === 0 ? (
                            <div className="mono text-xs text-zinc-500 border border-dashed border-zinc-800 p-8">
                                NO AGENTS MATCH · ADJUST FILTER
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-zinc-800 border border-zinc-800">
                                {filtered.map((a) => {
                                    const sel = selected.includes(a.id);
                                    return (
                                        <div
                                            key={a.id}
                                            data-testid={`agent-card-${a.id}`}
                                            className={`group relative bg-[#0d0d0d] p-5 hover:bg-[#111] transition-colors ${sel ? "outline outline-1 outline-cyan-400 -outline-offset-1 bg-cyan-400/[0.04]" : ""}`}
                                        >
                                            <div className="flex items-start justify-between mb-3">
                                                <div className="mono text-[10px] text-cyan-400 uppercase tracking-widest">
                                                    {a.category}
                                                </div>
                                                <div className="mono text-[10px] text-zinc-600">
                                                    {a.id}
                                                </div>
                                            </div>
                                            <div className="mono text-base text-white mb-2 break-words">
                                                {a.name}
                                            </div>
                                            <p className="text-xs text-zinc-500 leading-relaxed line-clamp-3 min-h-[3.5rem]">
                                                {a.description}
                                            </p>
                                            <button
                                                data-testid={`agent-deploy-btn-${a.id}`}
                                                onClick={() => toggle(a.id)}
                                                className={`mt-4 w-full mono text-[10px] uppercase tracking-widest py-2 border transition-colors ${
                                                    sel
                                                        ? "border-cyan-400 bg-cyan-400 text-black"
                                                        : "border-zinc-700 text-zinc-300 hover:border-cyan-400 hover:text-cyan-400"
                                                }`}
                                            >
                                                {sel ? "✓ Deployed" : "Deploy"}
                                            </button>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
