"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock, Filter, Layers, ListFilter } from "lucide-react";
import { cn } from "@/lib/utils";

export default function CalendarPage() {
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    // Generating a realistic mock month
    const calendarCells = Array.from({ length: 35 }).map((_, i) => {
        const isCurrentMonth = i >= 3 && i <= 33;
        const date = isCurrentMonth ? i - 2 : i < 3 ? 28 + i : i - 33;
        return {
            date,
            isCurrentMonth,
            hasTask: i === 12 || i === 18 || i === 25 || i === 22,
            isToday: i === 18
        };
    });

    return (
        <div className="h-full flex flex-col pb-6">
            <div className="flex flex-col gap-4 pt-4 mb-8">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">Timeline & Calendar</h1>
                        <p className="text-sm text-[var(--muted-foreground)] mt-1">Visualize your sprint deadlines across all active projects.</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <div className="flex bg-[var(--card)] border border-[var(--border)] rounded-lg p-1">
                            <button className="px-4 py-1.5 text-sm font-medium bg-[var(--accent)] rounded-md shadow-sm">Month</button>
                            <button className="px-4 py-1.5 text-sm font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">Week</button>
                            <button className="px-4 py-1.5 text-sm font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">Timeline</button>
                        </div>
                        <button className="flex items-center gap-2 px-3 py-2 bg-[var(--card)] border border-[var(--border)] rounded-lg text-sm font-medium hover:bg-[var(--accent)] transition-colors">
                            <ListFilter className="w-4 h-4 text-[var(--muted-foreground)]" /> View
                        </button>
                    </div>
                </div>
            </div>

            <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl shadow-sm overflow-hidden flex-1 flex flex-col relative">
                <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border)] bg-[var(--accent)]/30 backdrop-blur-sm">
                    <div className="flex items-center gap-4">
                        <h2 className="text-xl font-bold text-[var(--foreground)]">October 2026</h2>
                        <div className="flex items-center gap-1">
                            <button className="p-1 hover:bg-[var(--border)] rounded-md text-[var(--muted-foreground)] transition-colors">
                                <ChevronLeft className="w-5 h-5" />
                            </button>
                            <button className="px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-[var(--background)] border border-[var(--border)] rounded shadow-sm text-[var(--foreground)]">Today</button>
                            <button className="p-1 hover:bg-[var(--border)] rounded-md text-[var(--muted-foreground)] transition-colors">
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-7 border-b border-[var(--border)] bg-[var(--background)]">
                    {days.map(day => (
                        <div key={day} className="py-2 text-center text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wider border-r border-[var(--border)] last:border-0">
                            {day}
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-7 grid-rows-5 flex-1 relative bg-[var(--background)]">
                    {calendarCells.map((cell, i) => (
                        <div
                            key={i}
                            className={cn(
                                "border-r border-b border-[var(--border)] p-2 transition-colors min-h-[100px] hover:bg-[var(--accent)] group relative cursor-pointer",
                                !cell.isCurrentMonth && "bg-[var(--card)]/50 text-[var(--muted-foreground)] opacity-50",
                                cell.isToday && "bg-[var(--primary)]/5"
                            )}
                        >
                            <span className={cn(
                                "flex items-center justify-center w-7 h-7 text-sm font-medium rounded-full mb-1",
                                cell.isToday ? "bg-[var(--primary)] text-white shadow-md" : "text-[var(--foreground)] group-hover:bg-[var(--border)]"
                            )}>
                                {cell.date}
                            </span>

                            {cell.hasTask && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className={cn(
                                        "text-xs px-2 py-1 rounded truncate shadow-sm mb-1 text-white flex items-center gap-1",
                                        i === 12 ? "bg-amber-500" : i === 18 ? "bg-rose-500" : "bg-indigo-500"
                                    )}
                                >
                                    <CalendarIcon className="w-3 h-3 flex-shrink-0" />
                                    {i === 12 ? 'FB-1042 UI Audit' : i === 18 ? 'FB-192 Launch Prep' : 'Team Sync'}
                                </motion.div>
                            )}

                            {i === 22 && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-xs px-2 py-1 rounded truncate shadow-sm mb-1 text-indigo-500 bg-indigo-500/10 border border-indigo-500/20 font-medium"
                                >
                                    Sprint Retro
                                </motion.div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
