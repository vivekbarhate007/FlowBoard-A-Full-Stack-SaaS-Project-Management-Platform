"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
    ArrowRight,
    CalendarDays,
    CheckCircle2,
    Clock,
    Filter,
    ListTodo,
    MoreHorizontal,
    Search,
    SortAsc,
    X,
    AlignLeft,
    Calendar,
    Star,
    User
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

export default function MyTasksPage() {
    const [selectedTask, setSelectedTask] = useState<any | null>(null);
    const tasks = [
        { id: "FB-1048", title: "Review frontend boilerplate setup", tag: "Review", priority: "high", status: "To Do", due: "Today", overdue: false, isImportant: true, assignee: "Vivek Barhate", note: "Check the authentication boilerplate code structure and implement proper token checks." },
        { id: "FB-1051", title: "Refactor settings page layout", tag: "Design", priority: "medium", status: "In Progress", due: "Tomorrow", overdue: false, isImportant: false, assignee: "Sarah Chen", note: "Update the settings UI to match the new Figma designs for the account structure." },
        { id: "FB-1052", title: "Add loading skeletons to auth flow", tag: "Feature", priority: "urgent", status: "In Progress", due: "Yesterday", overdue: true, isImportant: true, assignee: "Marcus J", note: "Insert framer motion skeleton placeholders before the actual component renders." },
        { id: "FB-1065", title: "Update Terms of Service", tag: "Legal", priority: "low", status: "To Do", due: "Next Week", overdue: false, isImportant: false, assignee: "Elena R", note: "Legal approved the new TOS, we just need to update the website copy." },
    ];

    const getPriorityColor = (p: string) => {
        switch (p) {
            case 'urgent': return 'text-rose-500 bg-rose-500/10 border-rose-500/20';
            case 'high': return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
            case 'medium': return 'text-blue-500 bg-blue-500/10 border-blue-500/20';
            case 'low': return 'text-slate-500 bg-slate-500/10 border-slate-500/20';
            default: return 'text-slate-500 bg-slate-500/10 border-slate-500/20';
        }
    };

    return (
        <div className="h-full flex flex-col pb-6">
            <div className="flex flex-col gap-4 pt-4 mb-8">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)] flex items-center gap-3">
                            My Tasks
                            <span className="bg-[var(--primary)]/10 text-[var(--primary)] text-sm px-2 py-0.5 rounded-full font-bold">4</span>
                        </h1>
                        <p className="text-sm text-[var(--muted-foreground)] mt-1">Focus on what's assigned directly to you.</p>
                    </div>
                </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-6 items-center justify-between">
                <div className="relative w-full max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted-foreground)]" />
                    <input
                        type="text"
                        placeholder="Search tasks..."
                        className="w-full pl-9 pr-4 py-2 bg-[var(--card)] border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 transition-all font-medium"
                    />
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-3 py-2 bg-[var(--card)] border border-[var(--border)] rounded-lg text-sm font-medium hover:bg-[var(--accent)] transition-colors">
                        <Filter className="w-4 h-4 text-[var(--muted-foreground)]" /> Filter
                    </button>
                    <button className="flex items-center gap-2 px-3 py-2 bg-[var(--card)] border border-[var(--border)] rounded-lg text-sm font-medium hover:bg-[var(--accent)] transition-colors">
                        <SortAsc className="w-4 h-4 text-[var(--muted-foreground)]" /> Sort
                    </button>
                </div>
            </div>

            <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl shadow-sm overflow-hidden flex-1 relative flex flex-col">
                <div className="grid grid-cols-12 gap-4 px-6 py-3 border-b border-[var(--border)] bg-[var(--accent)]/30 text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wider">
                    <div className="col-span-1">ID</div>
                    <div className="col-span-5">Title</div>
                    <div className="col-span-2">Status</div>
                    <div className="col-span-2">Priority</div>
                    <div className="col-span-2">Due Date</div>
                </div>

                <div className="flex-1 overflow-y-auto w-full group/list">
                    {tasks.map((task, i) => (
                        <motion.div
                            key={task.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.05 }}
                            onClick={() => setSelectedTask(task)}
                            className="grid grid-cols-12 gap-4 px-6 py-4 border-b border-[var(--border)] hover:bg-[var(--accent)]/50 transition-colors items-center cursor-pointer group"
                        >
                            <div className="col-span-1 text-sm font-medium text-[var(--muted-foreground)] group-hover:text-[var(--primary)] transition-colors">
                                {task.id}
                            </div>
                            <div className="col-span-5 flex items-center gap-3">
                                <CheckCircle2 className="w-5 h-5 text-[var(--muted-foreground)] hover:text-emerald-500 hover:fill-emerald-500/20 transition-all" />
                                <span className="text-sm font-semibold text-[var(--foreground)] truncate pr-4">{task.title}</span>
                                <span className="hidden xl:inline-block text-xs font-semibold px-2 py-0.5 bg-[var(--background)] border border-[var(--border)] rounded text-[var(--muted-foreground)]">{task.tag}</span>
                            </div>
                            <div className="col-span-2">
                                <span className="text-xs font-semibold px-2.5 py-1 bg-[var(--background)] border border-[var(--border)] rounded-full text-[var(--muted-foreground)] inline-flex items-center gap-1.5">
                                    <div className={cn("w-1.5 h-1.5 rounded-full", task.status === 'To Do' ? 'bg-slate-400' : 'bg-indigo-500')} />
                                    {task.status}
                                </span>
                            </div>
                            <div className="col-span-2">
                                <span className={cn("text-[10px] px-2 py-0.5 rounded border uppercase tracking-wider font-bold", getPriorityColor(task.priority))}>
                                    {task.priority}
                                </span>
                            </div>
                            <div className="col-span-2 flex items-center justify-between">
                                <div className={cn("flex items-center gap-1.5 text-xs font-medium", task.overdue ? "text-rose-500" : "text-[var(--muted-foreground)]")}>
                                    <CalendarDays className="w-3.5 h-3.5" />
                                    {task.due}
                                </div>
                                <button className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] p-1 rounded transition-colors opacity-0 group-hover:opacity-100">
                                    <MoreHorizontal className="w-4 h-4" />
                                </button>
                            </div>
                        </motion.div>
                    ))}

                    <div className="px-6 py-12 flex flex-col items-center justify-center text-center opacity-50 block md:hidden">
                        <ListTodo className="w-12 h-12 text-[var(--muted-foreground)] mb-4" />
                        <p className="text-[var(--foreground)] font-medium">You're all caught up!</p>
                        <p className="text-sm text-[var(--muted-foreground)] mt-1">No more assigned tasks.</p>
                    </div>
                </div>
            </div>

            {/* Slide-over Modal for Task Details */}
            <AnimatePresence>
                {selectedTask && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedTask(null)}
                            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ x: '100%', opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: '100%', opacity: 0 }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            className="fixed inset-y-0 right-0 z-50 w-full max-w-xl bg-[var(--card)] border-l border-[var(--border)] shadow-2xl flex flex-col"
                        >
                            <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border)]">
                                <div className="flex items-center gap-3">
                                    <span className="text-sm font-semibold text-[var(--muted-foreground)]">{selectedTask.id}</span>
                                    <div className="w-1 h-4 bg-[var(--border)] rounded" />
                                    <button
                                        className={cn("p-1.5 rounded-md transition-colors", selectedTask.isImportant ? "text-amber-500 bg-amber-500/10" : "text-[var(--muted-foreground)] hover:bg-[var(--accent)] hover:text-amber-500")}
                                        title="Mark as Important"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            const important = !selectedTask.isImportant;
                                            setSelectedTask({ ...selectedTask, isImportant: important });
                                        }}
                                    >
                                        <Star className={cn("w-4 h-4", selectedTask.isImportant ? "fill-amber-500" : "")} />
                                    </button>
                                </div>
                                <div className="flex items-center gap-2">
                                    <button onClick={() => setSelectedTask(null)} className="p-2 text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--accent)] rounded-lg transition-colors">
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>

                            <div className="flex-1 overflow-y-auto w-full p-6 sm:p-8 space-y-8 no-scrollbar bg-[var(--background)]">
                                {/* Title */}
                                <div>
                                    <h2 className="text-2xl font-bold text-[var(--foreground)] mb-6 leading-tight">
                                        {selectedTask.title}
                                    </h2>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm mt-6">
                                        <div className="flex items-center gap-3">
                                            <span className="text-[var(--muted-foreground)] w-20">Assignee</span>
                                            <div className="flex items-center gap-2">
                                                <div className="w-6 h-6 rounded-full bg-indigo-500 flex items-center justify-center text-[10px] font-bold text-white shadow-sm ring-2 ring-[var(--background)]">
                                                    {selectedTask.assignee.substring(0, 2).toUpperCase()}
                                                </div>
                                                <span className="font-medium text-[var(--foreground)]">{selectedTask.assignee}</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="text-[var(--muted-foreground)] w-20">Due Date</span>
                                            <button className="flex items-center gap-2 hover:bg-[var(--accent)] px-2 py-1 -ml-2 rounded transition-colors text-[var(--foreground)] font-medium">
                                                <Calendar className="w-4 h-4 text-[var(--muted-foreground)]" />
                                                {selectedTask.due}
                                                {selectedTask.overdue && <span className="text-xs text-rose-500 ml-1">(Overdue)</span>}
                                            </button>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="text-[var(--muted-foreground)] w-20">Status</span>
                                            <span className="font-medium bg-[var(--accent)] px-2.5 py-1 rounded-md text-[var(--foreground)]">
                                                {selectedTask.status}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="text-[var(--muted-foreground)] w-20">Labels</span>
                                            <span className="font-medium bg-[var(--background)] border border-[var(--border)] px-2.5 py-1 rounded-md text-[var(--foreground)]">
                                                {selectedTask.tag}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <hr className="border-[var(--border)]" />

                                {/* Note / Description */}
                                <div>
                                    <h3 className="text-sm font-semibold text-[var(--foreground)] mb-4 flex items-center gap-2">
                                        <AlignLeft className="w-4 h-4" /> Task Note
                                    </h3>
                                    <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 text-sm text-[var(--foreground)] hover:border-[var(--primary)]/50 transition-colors cursor-text group">
                                        <p className="min-h-[80px] leading-relaxed text-[var(--muted-foreground)] group-hover:text-[var(--foreground)] transition-colors">
                                            {selectedTask.note}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}
