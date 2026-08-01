import React from "react";
import { Radio, Shield, Zap } from "lucide-react";

export default function Header({
    complianceOk,
    redacted,
    setRedacted,
    active,
    setActive,
    tabs,
}) {
    return (
        <header className="border-b border-zinc-800 bg-[#0a0a0a] sticky top-0 z-40 backdrop-blur">
            <div className="max-w-[1600px] mx-auto px-8 py-4 flex items-center justify-between">
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-3">
                        <div className="h-8 w-8 border border-cyan-400 flex items-center justify-center">
                            <Radio
                                size={16}
                                strokeWidth={1.5}
                                className="text-cyan-400"
                            />
                        </div>
                        <div>
                            <div className="mono text-[10px] tracking-widest text-cyan-400">
                                MISSION-CONTROL / v5
                            </div>
                            <div className="font-display text-lg leading-none">
                                AGENCY SWARM
                            </div>
                        </div>
                    </div>
                    <div className="hidden md:flex items-center gap-1 border-l border-zinc-800 pl-6">
                        {tabs.map((t) => (
                            <button
                                key={t.id}
                                data-testid={`nav-tab-${t.id}`}
                                onClick={() => setActive(t.id)}
                                className={`px-4 py-2 mono text-xs uppercase tracking-widest transition-colors ${
                                    active === t.id
                                        ? "text-cyan-400 border-b border-cyan-400"
                                        : "text-zinc-500 hover:text-white"
                                }`}
                            >
                                {t.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <button
                        data-testid="redacted-toggle-btn"
                        onClick={() => setRedacted((v) => !v)}
                        className={`flex items-center gap-2 border px-3 py-2 mono text-[10px] uppercase tracking-widest transition-colors ${
                            redacted
                                ? "border-cyan-400 text-cyan-400 bg-cyan-400/5"
                                : "border-zinc-800 text-zinc-400 hover:border-zinc-600"
                        }`}
                    >
                        <Zap size={12} strokeWidth={1.5} />
                        Redacted {redacted ? "ON" : "OFF"}
                    </button>
                    <div
                        className="flex items-center gap-2"
                        data-testid="compliance-indicator"
                    >
                        <Shield
                            size={14}
                            strokeWidth={1.5}
                            className={
                                complianceOk
                                    ? "text-emerald-400"
                                    : "text-red-500"
                            }
                        />
                        <div>
                            <div className="mono text-[10px] uppercase tracking-widest text-zinc-500">
                                Compliance
                            </div>
                            <div
                                className={`mono text-xs ${complianceOk ? "text-emerald-400" : "text-red-500"}`}
                            >
                                {complianceOk ? "18+ VERIFIED" : "GATED"}
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="pulse-dot h-2 w-2 bg-emerald-400" />
                        <span className="mono text-[10px] uppercase tracking-widest text-emerald-400">
                            LIVE · #FORTHEKiDS
                        </span>
                    </div>
                </div>
            </div>
        </header>
    );
}
