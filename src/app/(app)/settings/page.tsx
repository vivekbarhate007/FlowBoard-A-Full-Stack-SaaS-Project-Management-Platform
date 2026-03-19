"use client";

import { motion } from "framer-motion";
import { Bell, Shield, User, CreditCard, Paintbrush, Link as LinkIcon, Save } from "lucide-react";

export default function SettingsPage() {
    const tabs = [
        { name: "Profile", icon: User, active: true },
        { name: "Account", icon: Shield, active: false },
        { name: "Appearance", icon: Paintbrush, active: false },
        { name: "Notifications", icon: Bell, active: false },
        { name: "Billing", icon: CreditCard, active: false },
        { name: "Integrations", icon: LinkIcon, active: false },
    ];

    return (
        <div className="h-full flex flex-col pb-6">
            <div className="flex flex-col gap-4 pt-4 mb-8">
                <div>
                    <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">Settings</h1>
                    <p className="text-sm text-[var(--muted-foreground)] mt-1">Manage your account preferences and integrations.</p>
                </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar Nav */}
                <div className="w-full md:w-64 flex flex-col gap-1">
                    {tabs.map((tab, i) => (
                        <button
                            key={i}
                            className={`flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${tab.active
                                    ? "bg-[var(--primary)]/10 text-[var(--primary)]"
                                    : "text-[var(--muted-foreground)] hover:bg-[var(--accent)] hover:text-[var(--foreground)]"
                                }`}
                        >
                            <tab.icon className="w-4 h-4" />
                            {tab.name}
                        </button>
                    ))}
                </div>

                {/* Content Area */}
                <div className="flex-1 bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 shadow-sm overflow-hidden relative group">
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                        <div>
                            <h2 className="text-xl font-bold text-[var(--foreground)] mb-1">Public Profile</h2>
                            <p className="text-sm text-[var(--muted-foreground)] mb-6">This is how others will see you on FlowBoard.</p>
                        </div>

                        <div className="flex items-center gap-6 pb-6 border-b border-[var(--border)]">
                            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-cyan-400 to-indigo-500 text-white flex items-center justify-center text-3xl font-bold shadow-sm ring-4 ring-[var(--background)]">
                                VB
                            </div>
                            <div className="flex flex-col gap-2">
                                <button className="px-4 py-2 text-sm font-semibold bg-[var(--accent)] hover:bg-[var(--border)] text-[var(--foreground)] rounded-lg transition-colors">
                                    Upload new picture
                                </button>
                                <button className="px-4 py-2 text-sm font-medium text-[var(--muted-foreground)] hover:text-rose-500 transition-colors">
                                    Remove picture
                                </button>
                            </div>
                        </div>

                        <div className="space-y-4 max-w-lg">
                            <div>
                                <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5">Full Name</label>
                                <input
                                    type="text"
                                    defaultValue="Vivek Barhate"
                                    className="w-full px-4 py-2.5 bg-[var(--background)] border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] transition-all font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5 flex justify-between">
                                    <span>Username</span>
                                    <span className="text-[var(--muted-foreground)] font-normal text-xs mt-0.5">flowboard.app/@vivek</span>
                                </label>
                                <div className="relative flex items-center">
                                    <span className="absolute left-3 text-[var(--muted-foreground)] text-sm">@</span>
                                    <input
                                        type="text"
                                        defaultValue="vivek"
                                        className="w-full pl-8 pr-4 py-2.5 bg-[var(--background)] border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] transition-all font-medium"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5">Job Title</label>
                                <input
                                    type="text"
                                    defaultValue="Product Manager"
                                    className="w-full px-4 py-2.5 bg-[var(--background)] border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] transition-all font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5">Bio</label>
                                <textarea
                                    rows={4}
                                    defaultValue="Building the best PM suite."
                                    className="w-full px-4 py-2.5 bg-[var(--background)] border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] transition-all resize-none text-[var(--muted-foreground)]"
                                />
                                <p className="text-xs text-[var(--muted-foreground)] mt-2">Brief description for your profile. URLs are hyperlinked.</p>
                            </div>
                        </div>

                        <div className="pt-6 mt-6 border-t border-[var(--border)] flex justify-end">
                            <button className="flex justify-center items-center gap-2 rounded-lg bg-[var(--primary)] text-white px-6 py-2.5 text-sm font-semibold shadow-sm hover:bg-[var(--primary)]/90 transition-all">
                                <Save className="w-4 h-4" />
                                Save changes
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
