import React, { useState } from "react";
import { verifyCompliance } from "@/lib/api";
import { Button } from "@/components/ui/button";

export default function AgeGate({ onVerified }) {
    const [dob, setDob] = useState("");
    const [tos, setTos] = useState(false);
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    const submit = async (e) => {
        e.preventDefault();
        setError("");
        if (!dob) return setError("Enter your date of birth.");
        if (!tos) return setError("Accept the Terms of Service to continue.");
        try {
            setBusy(true);
            const rec = await verifyCompliance(dob);
            localStorage.setItem("mc.compliance", JSON.stringify(rec));
            onVerified?.(rec);
        } catch (err) {
            const detail =
                err?.response?.data?.detail ||
                "Verification failed. You must be 18+.";
            setError(detail);
        } finally {
            setBusy(false);
        }
    };

    return (
        <div
            className="fixed inset-0 z-[200] bg-black flex items-center justify-center scanlines"
            data-testid="age-gate-overlay"
        >
            <div className="grid-lines absolute inset-0 opacity-40 pointer-events-none" />
            <div className="relative w-full max-w-3xl mx-6 border border-zinc-800 bg-[#0a0a0a] p-10">
                <div className="flex items-baseline justify-between border-b border-zinc-800 pb-4 mb-8">
                    <div>
                        <div className="mono text-xs text-cyan-400 tracking-widest">
                            MISSION-CONTROL / GATE-01
                        </div>
                        <h1 className="font-display text-4xl mt-2">
                            RESTRICTED ACCESS
                        </h1>
                    </div>
                    <div className="mono text-xs text-zinc-500">18+ ONLY</div>
                </div>
                <p className="text-zinc-400 max-w-xl leading-relaxed">
                    Mission Control: Agency Swarm v5 is a 24/7 live-stream
                    orchestration platform. You must be at least{" "}
                    <span className="text-white">18 years of age</span> and
                    accept our Terms of Service to proceed. This gate is
                    non-skippable.
                </p>
                <form onSubmit={submit} className="mt-8 space-y-6">
                    <label className="block">
                        <span className="mono text-xs text-zinc-500 uppercase tracking-widest">
                            Date of Birth
                        </span>
                        <input
                            data-testid="age-gate-dob-input"
                            type="date"
                            value={dob}
                            onChange={(e) => setDob(e.target.value)}
                            className="mt-2 w-full bg-transparent border border-zinc-800 focus:border-cyan-400 outline-none px-4 py-3 mono text-white"
                            max={new Date().toISOString().slice(0, 10)}
                        />
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer select-none">
                        <input
                            data-testid="age-gate-tos-checkbox"
                            type="checkbox"
                            checked={tos}
                            onChange={(e) => setTos(e.target.checked)}
                            className="mt-1 h-4 w-4 accent-cyan-400"
                        />
                        <span className="text-sm text-zinc-300 leading-relaxed">
                            I confirm I am 18 or older and I accept the{" "}
                            <span className="underline text-cyan-400">
                                Terms of Service
                            </span>{" "}
                            and the 10% #FORTHEKiDS charity commitment on all
                            transactions.
                        </span>
                    </label>
                    {error && (
                        <div
                            className="mono text-xs text-red-500 border border-red-900 px-3 py-2 bg-red-950/20"
                            data-testid="age-gate-error"
                        >
                            {error}
                        </div>
                    )}
                    <div className="flex items-center gap-4 pt-2">
                        <Button
                            data-testid="age-gate-submit-btn"
                            type="submit"
                            disabled={busy}
                            className="bg-cyan-400 hover:bg-cyan-300 text-black mono uppercase tracking-widest px-8 py-6 border-0"
                        >
                            {busy ? "Verifying…" : "Grant Access →"}
                        </Button>
                        <div className="mono text-xs text-zinc-600">
                            NO ROUND CORNERS · NO SHADOWS · NO SLOP
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}
