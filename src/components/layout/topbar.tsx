import { Bell, Menu, Search, User } from "lucide-react";
import { FC } from "react";

export const Topbar: FC = () => {
    return (
        <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-[var(--border)] bg-[var(--background)]/80 px-4 backdrop-blur-xl md:px-6 shadow-sm shadow-[var(--border)]/50">
            <div className="flex items-center gap-4 md:hidden">
                <button className="rounded-md p-2 text-[var(--muted-foreground)] hover:bg-[var(--accent)] hover:text-[var(--foreground)] transition-colors">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Toggle Sidebar</span>
                </button>
            </div>

            <div className="hidden md:flex flex-1 max-w-lg items-center text-sm">
                <div className="relative w-full max-w-sm">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-[var(--muted-foreground)] pointer-events-none" />
                    <input
                        type="search"
                        placeholder="Search tasks, docs..."
                        className="w-full flex-1 appearance-none rounded-md border border-[var(--border)] bg-[var(--accent)]/50 px-9 py-2 text-[var(--foreground)] shadow-inner transition-colors border-transparent focus:border-[var(--primary)] focus:outline-none focus:ring-1 focus:ring-[var(--primary)] placeholder-[var(--muted-foreground)]"
                    />
                </div>
            </div>

            <div className="flex items-center gap-4 ml-auto">
                <button className="relative p-2 text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">
                    <Bell className="h-5 w-5" />
                    <span className="absolute right-1.5 top-1.5 flex h-2 w-2 rounded-full bg-[var(--destructive)] shadow-sm shadow-[var(--destructive)]"></span>
                    <span className="sr-only">Notifications</span>
                </button>
                <button className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-cyan-500 to-blue-500 text-sm font-medium text-white shadow-md shadow-blue-500/20 transform hover:scale-105 transition-transform">
                    VB
                </button>
            </div>
        </header>
    );
};
