"use client";

import { cn } from "@/lib/utils";
import { Link2, LayoutDashboard, Settings, Layers, FolderGit2, Search, Plus, Users, CalendarDays, Activity, CheckSquare } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FC } from "react";

const NAV_ITEMS = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/my-tasks", label: "My Tasks", icon: CheckSquare },
    { href: "/issues", label: "Issues (Board)", icon: Layers },
    { href: "/calendar", label: "Calendar", icon: CalendarDays },
    { href: "/team", label: "Team", icon: Users },
    { href: "/activity", label: "Activity", icon: Activity },
];

export const Sidebar: FC = () => {
    const pathname = usePathname();

    return (
        <aside className="hidden w-64 md:flex flex-col border-r border-[var(--border)] bg-[var(--card)]/50 backdrop-blur-xl shrink-0 transition-all duration-300">
            <div className="flex h-16 shrink-0 items-center gap-2 px-6">
                <div className="flex bg-[var(--primary)] h-8 w-8 items-center justify-center rounded-lg shadow-lg shadow-[var(--primary)]/30">
                    <Link2 className="h-5 w-5 text-white" />
                </div>
                <span className="font-semibold tracking-tight text-lg mt-0.5">FlowBoard</span>
            </div>

            <div className="flex flex-1 flex-col overflow-y-auto px-4 py-4 gap-6">
                <div className="space-y-1">
                    <button className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-[var(--muted-foreground)] hover:bg-[var(--accent)] hover:text-[var(--foreground)] transition-colors">
                        <Search className="h-4 w-4" />
                        <span>Search</span>
                        <kbd className="ml-auto rounded bg-[var(--background)] px-1.5 py-0.5 text-[10px] font-sans font-medium text-[var(--muted-foreground)] border border-[var(--border)]">
                            ⌘K
                        </kbd>
                    </button>
                </div>

                <div className="space-y-1">
                    <div className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
                        Workspace
                    </div>
                    {NAV_ITEMS.map((item) => {
                        const isActive = pathname === item.href;
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "group flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-all duration-200",
                                    isActive
                                        ? "bg-[var(--primary)]/10 text-[var(--primary)]"
                                        : "text-[var(--muted-foreground)] hover:bg-[var(--accent)] hover:text-[var(--foreground)]"
                                )}
                            >
                                <Icon className={cn("h-4 w-4", isActive ? "text-[var(--primary)]" : "text-[var(--muted-foreground)] group-hover:text-[var(--foreground)]")} />
                                {item.label}
                            </Link>
                        );
                    })}
                </div>

                <div className="mt-auto space-y-1 pt-6 border-t border-[var(--border)]">
                    <Link
                        href="/settings"
                        className="group flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-[var(--muted-foreground)] hover:bg-[var(--accent)] hover:text-[var(--foreground)] transition-colors"
                    >
                        <Settings className="h-4 w-4" />
                        Settings
                    </Link>
                    <button className="group flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-[var(--muted-foreground)] hover:bg-[var(--accent)] hover:text-[var(--foreground)] transition-colors">
                        <div className="flex h-5 w-5 items-center justify-center rounded bg-gradient-to-br from-indigo-500 to-purple-500 text-white">
                            V
                        </div>
                        <span>Vivek's Workspace</span>
                    </button>
                </div>
            </div>
        </aside>
    );
};
