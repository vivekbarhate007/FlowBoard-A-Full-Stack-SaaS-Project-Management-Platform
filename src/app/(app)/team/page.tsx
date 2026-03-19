"use client";

import { motion } from "framer-motion";
import { Mail, MessageSquare, MoreHorizontal, Plus, Search, Shield, UserPlus } from "lucide-react";

export default function TeamPage() {
    const team = [
        { name: "Vivek Barhate", role: "Product Manager", type: "Owner", email: "vivek@flowboard.app", color: "bg-blue-500", initials: "VB" },
        { name: "Sarah Chen", role: "Frontend Engineer", type: "Admin", email: "sarah@flowboard.app", color: "bg-emerald-500", initials: "SC" },
        { name: "Marcus Johnson", role: "Backend Engineer", type: "Member", email: "marcus@flowboard.app", color: "bg-indigo-500", initials: "MJ" },
        { name: "Elena Rodriguez", role: "Product Designer", type: "Member", email: "elena@flowboard.app", color: "bg-purple-500", initials: "ER" },
        { name: "Alex Chen", role: "DevOps Engineer", type: "Member", email: "alex@flowboard.app", color: "bg-rose-500", initials: "AC" },
    ];

    return (
        <div className="h-full flex flex-col pb-6">
            <div className="flex flex-col gap-4 pt-4 mb-8">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">Team Directory</h1>
                        <p className="text-sm text-[var(--muted-foreground)] mt-1">Manage workspace members and their roles.</p>
                    </div>
                    <button className="flex items-center gap-2 bg-[var(--foreground)] text-[var(--background)] px-4 py-2 rounded-lg font-semibold hover:bg-[var(--foreground)]/90 transition-colors shadow-sm">
                        <UserPlus className="w-4 h-4" />
                        Invite Member
                    </button>
                </div>
            </div>

            <div className="flex mb-6 items-center justify-between">
                <div className="relative w-full max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted-foreground)]" />
                    <input
                        type="text"
                        placeholder="Search team..."
                        className="w-full pl-9 pr-4 py-2 bg-[var(--card)] border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 transition-all font-medium"
                    />
                </div>
                <div className="flex bg-[var(--card)] border border-[var(--border)] rounded-lg p-1">
                    <button className="px-4 py-1.5 text-sm font-medium bg-[var(--accent)] rounded-md shadow-sm">All</button>
                    <button className="px-4 py-1.5 text-sm font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">Admins</button>
                    <button className="px-4 py-1.5 text-sm font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">Members</button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {team.map((member, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: i * 0.1 }}
                        className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-[var(--primary)]/50 transition-all group"
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div className={`w-12 h-12 rounded-full ${member.color} flex items-center justify-center text-lg font-bold text-white shadow-sm ring-4 ring-[var(--background)]`}>
                                {member.initials}
                            </div>
                            <button className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] p-1 rounded transition-colors opacity-0 group-hover:opacity-100">
                                <MoreHorizontal className="w-5 h-5" />
                            </button>
                        </div>

                        <h3 className="font-semibold text-lg text-[var(--foreground)] mb-1">{member.name}</h3>
                        <p className="text-sm text-[var(--muted-foreground)] mb-4">{member.role}</p>

                        <div className="flex items-center gap-2 mb-6">
                            {member.type === 'Owner' || member.type === 'Admin' ? (
                                <span className="flex items-center gap-1 text-xs font-semibold px-2 py-1 bg-[var(--primary)]/10 text-[var(--primary)] rounded text-indigo-500 uppercase tracking-wider">
                                    <Shield className="w-3 h-3" /> {member.type}
                                </span>
                            ) : (
                                <span className="text-xs font-semibold px-2 py-1 bg-[var(--accent)] text-[var(--foreground)] rounded uppercase tracking-wider">
                                    {member.type}
                                </span>
                            )}
                        </div>

                        <div className="flex items-center gap-2 pt-4 border-t border-[var(--border)]">
                            <button className="flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium bg-[var(--accent)] hover:bg-[var(--border)] transition-colors rounded-lg">
                                <Mail className="w-4 h-4" /> Email
                            </button>
                            <button className="flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium bg-[var(--accent)] hover:bg-[var(--border)] transition-colors rounded-lg">
                                <MessageSquare className="w-4 h-4" /> Message
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
