"use client";

import { motion } from "framer-motion";
import { Activity, MessageSquare, Briefcase, FileText, CheckCircle2, RotateCw } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ActivityPage() {
    const activities = [
        { type: 'status', user: 'Sarah Chen', action: 'moved', target: 'FB-1048 Login Flow', to: 'Done', time: '10 mins ago', date: 'Today' },
        { type: 'comment', user: 'Marcus Johnson', action: 'commented on', target: 'FB-988 Form Validation Logic', text: `"The error state border needs to be 2px instead of 1px."`, time: '1 hour ago', date: 'Today' },
        { type: 'system', user: 'GitHub Bot', action: 'merged pull request', target: '#2041 to main branch', to: '', time: '3 hours ago', date: 'Today' },
        { type: 'create', user: 'Elena Rodriguez', action: 'created issue', target: 'FB-1099 Fix Dashboard Layout shift', to: 'To Do', time: '5 hours ago', date: 'Today' },
        { type: 'status', user: 'Vivek Barhate', action: 'moved', target: 'FB-1045 Database Migration', to: 'In Progress', time: 'Yesterday at 4:30 PM', date: 'Yesterday' },
        { type: 'comment', user: 'Sarah Chen', action: 'commented on', target: 'FB-1045 Database Migration', text: `"Are we rolling back the old index first?"`, time: 'Yesterday at 2:15 PM', date: 'Yesterday' },
    ];

    const getIcon = (type: string) => {
        switch (type) {
            case 'status': return <RotateCw className="w-4 h-4 text-emerald-500" />;
            case 'comment': return <MessageSquare className="w-4 h-4 text-indigo-500" />;
            case 'system': return <Activity className="w-4 h-4 text-slate-500" />;
            case 'create': return <CheckCircle2 className="w-4 h-4 text-cyan-500" />;
            default: return <Briefcase className="w-4 h-4 text-slate-500" />;
        }
    };

    const grouped = activities.reduce((acc, curr) => {
        if (!acc[curr.date]) acc[curr.date] = [];
        acc[curr.date].push(curr);
        return acc;
    }, {} as Record<string, typeof activities>);

    return (
        <div className="h-full flex flex-col pb-6 max-w-4xl mx-auto w-full">
            <div className="flex flex-col gap-4 pt-4 mb-8">
                <div>
                    <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">Workspace Activity</h1>
                    <p className="text-sm text-[var(--muted-foreground)] mt-1">Audit log of all actions happening across projects.</p>
                </div>
            </div>

            <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl shadow-sm p-6 sm:p-10 relative">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[var(--primary)]/5 to-[var(--primary)]/10 rounded-full blur-3xl mix-blend-plus-lighter pointer-events-none" />

                {Object.entries(grouped).map(([date, items], gIdx) => (
                    <div key={date} className="mb-12 last:mb-0 relative">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)] mb-6 sticky top-0 bg-[var(--card)]/80 backdrop-blur-sm z-10 py-2 inline-block px-3 rounded border border-[var(--border)]">
                            {date}
                        </h3>

                        <div className="space-y-8 pl-4">
                            {items.map((activity, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: (gIdx * 0.1) + (i * 0.05) }}
                                    className="flex gap-6 group"
                                >
                                    <div className="relative flex flex-col items-center">
                                        <div className="w-10 h-10 rounded-full bg-[var(--background)] border border-[var(--border)] flex items-center justify-center shadow-sm z-10 group-hover:scale-110 group-hover:border-[var(--primary)]/50 transition-all">
                                            {getIcon(activity.type)}
                                        </div>
                                        {/* Continuous line connecting dots, remove below last item */}
                                        {(i !== items.length - 1 || gIdx !== Object.entries(grouped).length - 1) && (
                                            <div className="w-px h-full bg-[var(--border)] absolute top-10" />
                                        )}
                                    </div>
                                    <div className="flex flex-col pb-2 justify-center w-full">
                                        <p className="text-sm text-[var(--foreground)] leading-relaxed">
                                            <span className="font-semibold">{activity.user}</span>{' '}
                                            <span className="text-[var(--muted-foreground)]">{activity.action}</span>{' '}
                                            <span className="font-medium hover:text-[var(--primary)] hover:underline cursor-pointer transition-colors">{activity.target}</span>
                                            {activity.to && <span className="text-[var(--muted-foreground)]"> to <span className="font-semibold text-[var(--foreground)] bg-[var(--accent)] px-1.5 py-0.5 rounded text-xs ml-1">{activity.to}</span></span>}
                                        </p>

                                        {activity.text && (
                                            <div className="mt-3 bg-[var(--background)] border border-[var(--border)] rounded-xl rounded-tl-none p-4 text-sm text-[var(--muted-foreground)] group-hover:border-[var(--primary)]/30 transition-colors italic">
                                                {activity.text}
                                            </div>
                                        )}

                                        <span className="text-xs text-[var(--muted-foreground)] mt-2 font-medium">{activity.time}</span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                ))}

                <div className="mt-8 flex justify-center">
                    <button className="px-4 py-2 text-sm font-semibold bg-[var(--accent)] hover:bg-[var(--border)] text-[var(--foreground)] rounded-lg transition-colors shadow-sm">
                        Load More Activity
                    </button>
                </div>
            </div>
        </div>
    );
}
