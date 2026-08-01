import React, { useEffect, useState } from "react";
import {
    DragDropContext,
    Droppable,
    Draggable,
} from "@hello-pangea/dnd";
import { listTasks, updateTaskStatus, deleteTask } from "@/lib/api";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";

const COLUMNS = [
    { id: "now", label: "NOW", color: "text-emerald-400", border: "border-emerald-500/50" },
    { id: "next", label: "NEXT", color: "text-amber-400", border: "border-amber-500/50" },
    { id: "blocked", label: "BLOCKED", color: "text-red-500", border: "border-red-500/50" },
    { id: "done", label: "DONE", color: "text-zinc-300", border: "border-zinc-500/50" },
];

export default function HermesKanban({ tasks, setTasks, viewerMode }) {
    const [loading, setLoading] = useState(true);

    const refresh = async () => {
        try {
            const t = await listTasks();
            setTasks(t);
        } catch (e) {
            /* noop */
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        refresh();
        const iv = setInterval(refresh, 5000);
        return () => clearInterval(iv);
    }, []);

    const onDragEnd = async (result) => {
        if (!result.destination) return;
        const { draggableId, destination, source } = result;
        if (source.droppableId === destination.droppableId) return;
        const nextStatus = destination.droppableId;
        // optimistic
        setTasks((prev) =>
            prev.map((t) => (t.id === draggableId ? { ...t, status: nextStatus } : t)),
        );
        try {
            await updateTaskStatus(draggableId, nextStatus);
            toast.success(`→ ${nextStatus.toUpperCase()}`);
        } catch (e) {
            toast.error("Move failed.");
            refresh();
        }
    };

    const remove = async (id) => {
        try {
            await deleteTask(id);
            setTasks((prev) => prev.filter((t) => t.id !== id));
        } catch (e) {
            toast.error("Delete failed.");
        }
    };

    return (
        <section
            className="border-b border-zinc-800"
            data-testid="hermes-kanban-section"
        >
            <div className="max-w-[1600px] mx-auto px-8 py-10">
                <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
                    <div>
                        <div className="mono text-xs text-cyan-400 tracking-widest">
                            HERMES / 03
                        </div>
                        <h2 className="font-display text-4xl md:text-5xl mt-2 tracking-tight">
                            MISSION CONTROL KANBAN
                        </h2>
                        <p className="text-zinc-500 mt-2 text-sm max-w-xl">
                            Viewer-safe board synced with the swarm orchestrator.
                            Drag cards across states. Real-time sync every 5s.
                        </p>
                    </div>
                    <div className="mono text-xs text-zinc-500">
                        TOTAL{" "}
                        <span className="text-white">{tasks.length}</span>
                    </div>
                </div>

                <DragDropContext onDragEnd={onDragEnd}>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-zinc-800 border border-zinc-800">
                        {COLUMNS.map((col) => (
                            <Droppable droppableId={col.id} key={col.id}>
                                {(provided, snapshot) => (
                                    <div
                                        ref={provided.innerRef}
                                        {...provided.droppableProps}
                                        data-testid={`kanban-col-${col.id}`}
                                        className={`bg-[#0d0d0d] p-4 min-h-[520px] transition-colors ${snapshot.isDraggingOver ? "bg-cyan-400/[0.03]" : ""}`}
                                    >
                                        <div className={`flex items-center justify-between border-b ${col.border} pb-3 mb-4`}>
                                            <div className={`mono text-sm uppercase tracking-widest ${col.color}`}>
                                                {col.label}
                                            </div>
                                            <div className="mono text-xs text-zinc-500">
                                                {tasks.filter((t) => t.status === col.id).length}
                                            </div>
                                        </div>
                                        <div className="space-y-3">
                                            {tasks
                                                .filter((t) => t.status === col.id)
                                                .map((t, idx) => (
                                                    <Draggable
                                                        draggableId={t.id}
                                                        index={idx}
                                                        key={t.id}
                                                    >
                                                        {(prov, snap) => (
                                                            <div
                                                                ref={prov.innerRef}
                                                                {...prov.draggableProps}
                                                                {...prov.dragHandleProps}
                                                                data-testid={`kanban-card-${t.id}`}
                                                                className={`border ${snap.isDragging ? "border-cyan-400" : "border-zinc-800"} bg-[#111] p-3 group hover:border-cyan-400/60 transition-colors`}
                                                                style={prov.draggableProps.style}
                                                            >
                                                                <div className="flex items-center justify-between mb-1">
                                                                    <span className={`mono text-[10px] uppercase tracking-widest ${
                                                                        t.mode === "reasoning" ? "text-cyan-400" : "text-amber-400"
                                                                    }`}>
                                                                        {t.mode === "reasoning" ? "SONNET" : "HAIKU"}
                                                                    </span>
                                                                    <button
                                                                        data-testid={`kanban-delete-${t.id}`}
                                                                        onClick={() => remove(t.id)}
                                                                        className="opacity-0 group-hover:opacity-100 text-zinc-500 hover:text-red-500 transition-opacity"
                                                                    >
                                                                        <Trash2 size={12} strokeWidth={1.5} />
                                                                    </button>
                                                                </div>
                                                                <div className={`${viewerMode ? "text-lg font-display" : "text-sm"} text-white leading-snug line-clamp-3`}>
                                                                    {t.title}
                                                                </div>
                                                                <div className="mt-2 mono text-[10px] text-zinc-500 flex items-center justify-between">
                                                                    <span>{t.agent_ids?.length || 0} agents</span>
                                                                    <span>{t.id.slice(0, 6)}</span>
                                                                </div>
                                                            </div>
                                                        )}
                                                    </Draggable>
                                                ))}
                                            {provided.placeholder}
                                            {tasks.filter((t) => t.status === col.id).length === 0 && !snapshot.isDraggingOver && (
                                                <div className="mono text-[10px] text-zinc-700 border border-dashed border-zinc-900 py-8 text-center">
                                                    · EMPTY ·
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </Droppable>
                        ))}
                    </div>
                </DragDropContext>

                {loading && (
                    <div className="mono text-xs text-zinc-500 mt-4">
                        Syncing…
                    </div>
                )}
            </div>
        </section>
    );
}
