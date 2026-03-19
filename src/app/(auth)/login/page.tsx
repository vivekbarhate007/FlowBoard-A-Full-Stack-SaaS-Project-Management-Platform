"use client";

import { motion } from "framer-motion";
import { ArrowRight, Github, Twitter } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setTimeout(() => setIsLoading(false), 1500);
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
        >
            <div className="mb-8">
                <h2 className="text-3xl font-bold tracking-tight text-[var(--foreground)]">Welcome back</h2>
                <p className="text-sm text-[var(--muted-foreground)] mt-2">
                    Enter your credentials to access your workspace.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5" htmlFor="email">
                        Email address
                    </label>
                    <input
                        id="email"
                        type="email"
                        placeholder="name@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full appearance-none rounded-lg border border-[var(--border)] bg-[var(--background)] px-4 py-3 placeholder:text-[var(--muted-foreground)] shadow-sm focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 transition-all font-medium"
                    />
                </div>

                <div>
                    <div className="flex items-center justify-between mb-1.5">
                        <label className="block text-sm font-medium text-[var(--foreground)]" htmlFor="password">
                            Password
                        </label>
                        <Link href="/forgot-password" className="text-sm font-medium text-[var(--primary)] hover:underline">
                            Forgot password?
                        </Link>
                    </div>
                    <input
                        id="password"
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="w-full appearance-none rounded-lg border border-[var(--border)] bg-[var(--background)] px-4 py-3 placeholder:text-[var(--muted-foreground)] shadow-sm focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 transition-all font-medium"
                    />
                </div>

                <button
                    type="submit"
                    disabled={isLoading}
                    className="flex w-full justify-center items-center gap-2 rounded-lg bg-[var(--foreground)] text-[var(--background)] px-4 py-3 text-sm font-semibold shadow hover:bg-[var(--foreground)]/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-70 disabled:cursor-not-allowed transition-all"
                >
                    {isLoading ? (
                        <div className="h-5 w-5 animate-spin rounded-full border-2 border-[var(--background)] border-t-transparent" />
                    ) : (
                        <>
                            Sign in
                            <ArrowRight className="w-4 h-4 ml-1" />
                        </>
                    )}
                </button>
            </form>

            <div className="mt-8 relative">
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                    <div className="w-full border-t border-[var(--border)]" />
                </div>
                <div className="relative flex justify-center text-xs font-medium uppercase tracking-wider">
                    <span className="bg-[var(--background)] px-3 text-[var(--muted-foreground)]">Or continue with</span>
                </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
                <button type="button" className="flex items-center justify-center gap-2 w-full rounded-lg bg-[var(--card)] border border-[var(--border)] px-4 py-3 text-sm font-medium hover:bg-[var(--accent)] transition-colors shadow-sm">
                    <Github className="w-4 h-4" />
                    GitHub
                </button>
                <button type="button" className="flex items-center justify-center gap-2 w-full rounded-lg bg-[var(--card)] border border-[var(--border)] px-4 py-3 text-sm font-medium hover:bg-[var(--accent)] transition-colors shadow-sm">
                    <Twitter className="w-4 h-4" />
                    Twitter
                </button>
            </div>

            <p className="mt-10 text-center text-sm text-[var(--muted-foreground)]">
                Don&apos;t have an account?{" "}
                <Link href="/signup" className="font-semibold text-[var(--primary)] hover:underline transition-all">
                    Sign up for free
                </Link>
            </p>
        </motion.div>
    );
}
