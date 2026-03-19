import { Layers } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
    return (
        <div className="flex min-h-screen bg-[var(--background)]">
            {/* Left side: branding and visuals */}
            <div className="hidden lg:flex flex-col w-1/2 relative overflow-hidden bg-[var(--card)] border-r border-[var(--border)]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_var(--primary)_0%,_transparent_40%)] opacity-20 mix-blend-plus-lighter" />
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />

                <div className="relative z-10 flex flex-col h-full p-12">
                    <Link href="/" className="flex items-center gap-2 w-fit">
                        <div className="flex bg-[var(--primary)] h-8 w-8 items-center justify-center rounded-lg shadow-lg shadow-[var(--primary)]/30">
                            <Layers className="h-5 w-5 text-white" />
                        </div>
                        <span className="font-semibold tracking-tight text-lg text-[var(--foreground)]">FlowBoard</span>
                    </Link>

                    <div className="mt-auto mb-12">
                        <blockquote className="space-y-6">
                            <p className="text-2xl font-medium leading-relaxed text-[var(--foreground)]">
                                "We switched to FlowBoard and our team's velocity doubled. It's simply the most beautiful, fastest issue tracker ever built."
                            </p>
                            <footer className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500" />
                                <div>
                                    <div className="font-semibold text-sm text-[var(--foreground)]">Sophia Martinez</div>
                                    <div className="text-sm text-[var(--muted-foreground)]">VP of Engineering at NextGen</div>
                                </div>
                            </footer>
                        </blockquote>
                    </div>

                    {/* Abstract visual widget */}
                    <div className="absolute bottom-12 right-12 w-64 h-64 bg-gradient-to-br from-[var(--primary)]/20 to-[var(--primary)]/5 rounded-2xl border border-[var(--border)] backdrop-blur-xl -rotate-6 shadow-2xl skew-y-6 opacity-80" />
                    <div className="absolute bottom-16 right-16 w-64 h-64 bg-gradient-to-tr from-cyan-500/20 to-indigo-500/5 rounded-2xl border border-[var(--border)] backdrop-blur-2xl rotate-3 shadow-xl opacity-90" />
                </div>
            </div>

            {/* Right side: form area */}
            <div className="flex flex-1 flex-col justify-center py-12 px-4 sm:px-6 lg:px-20 xl:px-24">
                <div className="mx-auto w-full max-w-sm lg:w-[400px]">
                    {children}
                </div>
            </div>
        </div>
    );
}
