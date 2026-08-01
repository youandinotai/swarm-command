import React, { useEffect, useState, useCallback } from "react";
import "@/App.css";
import { Toaster } from "@/components/ui/sonner";
import AgeGate from "@/components/AgeGate";
import Header from "@/components/Header";
import AgentLibrary from "@/components/AgentLibrary";
import SwarmEngine from "@/components/SwarmEngine";
import HermesKanban from "@/components/HermesKanban";
import CharityLedger from "@/components/CharityLedger";
import GameHooks from "@/components/GameHooks";

const TABS = [
    { id: "library", label: "Agents" },
    { id: "engine", label: "Swarm" },
    { id: "kanban", label: "Kanban" },
    { id: "charity", label: "Charity" },
    { id: "game", label: "Game" },
];

export default function App() {
    const [compliance, setCompliance] = useState(null);
    const [active, setActive] = useState("library");
    const [redacted, setRedacted] = useState(true);
    const [selectedAgents, setSelectedAgents] = useState([]);
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        const cached = localStorage.getItem("mc.compliance");
        if (cached) {
            try {
                setCompliance(JSON.parse(cached));
            } catch (e) {
                localStorage.removeItem("mc.compliance");
            }
        }
    }, []);

    const onTaskCreated = useCallback((task) => {
        setTasks((prev) => [task, ...prev]);
    }, []);

    const onTaskUpdated = useCallback((partial) => {
        setTasks((prev) =>
            prev.map((t) => (t.id === partial.id ? { ...t, ...partial } : t)),
        );
    }, []);

    if (!compliance) {
        return (
            <>
                <AgeGate onVerified={setCompliance} />
                <Toaster theme="dark" position="top-right" richColors />
            </>
        );
    }

    return (
        <div className="App min-h-screen bg-[#0a0a0a] text-white">
            <Header
                complianceOk={!!compliance}
                redacted={redacted}
                setRedacted={setRedacted}
                active={active}
                setActive={setActive}
                tabs={TABS}
            />
            <Hero active={active} tasks={tasks} />

            {active === "library" && (
                <AgentLibrary
                    selected={selectedAgents}
                    setSelected={setSelectedAgents}
                />
            )}
            {active === "engine" && (
                <SwarmEngine
                    selectedAgents={selectedAgents}
                    redacted={redacted}
                    onTaskCreated={onTaskCreated}
                    onTaskUpdated={onTaskUpdated}
                />
            )}
            {active === "kanban" && (
                <HermesKanban
                    tasks={tasks}
                    setTasks={setTasks}
                    viewerMode={redacted}
                />
            )}
            {active === "charity" && <CharityLedger />}
            {active === "game" && <GameHooks />}

            <Footer />
            <Toaster theme="dark" position="top-right" richColors />
        </div>
    );
}

function Hero({ active, tasks }) {
    const now = tasks.filter((t) => t.status === "now").length;
    const done = tasks.filter((t) => t.status === "done").length;
    const blocked = tasks.filter((t) => t.status === "blocked").length;

    return (
        <div className="border-b border-zinc-800 grid-lines relative overflow-hidden">
            <div className="max-w-[1600px] mx-auto px-8 py-14 relative">
                <div className="flex items-end justify-between flex-wrap gap-6">
                    <div className="max-w-3xl">
                        <div className="mono text-xs text-cyan-400 tracking-widest">
                            #FORTHEKiDS · 24/7 LIVE ORCHESTRATION
                        </div>
                        <h1 className="font-display text-5xl md:text-7xl mt-3 tracking-tight leading-[0.95]">
                            MISSION CONTROL
                            <br />
                            <span className="text-cyan-400">AGENCY SWARM v5</span>
                        </h1>
                        <p className="text-zinc-400 mt-4 max-w-xl leading-relaxed">
                            Command center for 144+ specialised AI agents. Route
                            through Claude 3.5 Haiku for speed or Sonnet for depth
                            via OmniRoute :20128. Every dollar routed → 10% to the
                            Sunday charity bucket.
                        </p>
                    </div>
                    <div className="grid grid-cols-3 gap-[1px] bg-zinc-800 border border-zinc-800">
                        <MiniStat label="NOW" val={now} color="text-emerald-400" />
                        <MiniStat label="BLOCKED" val={blocked} color="text-red-500" />
                        <MiniStat label="DONE" val={done} color="text-white" />
                    </div>
                </div>
                <div className="mt-8 mono text-[10px] text-zinc-600 uppercase tracking-widest">
                    ACTIVE VIEW · {active}
                </div>
            </div>
        </div>
    );
}

function MiniStat({ label, val, color }) {
    return (
        <div className="bg-[#0d0d0d] px-6 py-4 min-w-[110px]">
            <div className="mono text-[10px] uppercase tracking-widest text-zinc-500">
                {label}
            </div>
            <div className={`font-display text-3xl mt-1 ${color}`}>{val}</div>
        </div>
    );
}

function Footer() {
    return (
        <footer className="border-t border-zinc-800 mt-8">
            <div className="max-w-[1600px] mx-auto px-8 py-6 flex items-center justify-between flex-wrap gap-4">
                <div className="mono text-[10px] uppercase tracking-widest text-zinc-500">
                    MISSION-CONTROL v5.0.0 · SWISS-DARK-01 · NO-SLOP
                </div>
                <div className="mono text-[10px] uppercase tracking-widest text-zinc-500">
                    OMNIROUTE :20128 · CLAUDE 3.5 · #FORTHEKiDS
                </div>
            </div>
        </footer>
    );
}
