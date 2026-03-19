"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function ResetPasswordPage() {
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isDone, setIsDone] = useState(false);

    // Simple validation for simulation
    const isMatch = password === confirmPassword;
    const isLength = password.length >= 8;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!isMatch || !isLength) return;

        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            setIsDone(true);
        }, 1500);
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
        >
            <div className="mb-8">
                <h2 className="text-3xl font-bold tracking-tight text-[var(--foreground)]">Create new password</h2>
                <p className="text-sm text-[var(--muted-foreground)] mt-2">
                    Your new password must be unique from those previously used.
                </p>
            </div>

            {!isDone ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5" htmlFor="password">
                            New Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="w-full appearance-none rounded-lg border border-[var(--border)] bg-[var(--background)] px-4 py-3 placeholder:text-[var(--muted-foreground)] shadow-sm focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 transition-all font-medium"
                        />
                        {password.length > 0 && !isLength && (
                            <p className="text-xs text-rose-500 mt-2 flex items-center gap-1">
                                Must be at least 8 characters
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5" htmlFor="confirmPassword">
                            Confirm Password
                        </label>
                        <input
                            id="confirmPassword"
                            type="password"
                            placeholder="••••••••"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                            className="w-full appearance-none rounded-lg border border-[var(--border)] bg-[var(--background)] px-4 py-3 placeholder:text-[var(--muted-foreground)] shadow-sm focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 transition-all font-medium"
                        />
                        {confirmPassword.length > 0 && !isMatch && (
                            <p className="text-xs text-rose-500 mt-2 flex items-center gap-1">
                                Passwords do not match
                            </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading || !isMatch || !isLength}
                        className="flex w-full justify-center items-center gap-2 rounded-lg bg-[var(--foreground)] text-[var(--background)] px-4 py-3 text-sm font-semibold shadow hover:bg-[var(--foreground)]/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-70 disabled:cursor-not-allowed transition-all"
                    >
                        {isLoading ? (
                            <div className="h-5 w-5 animate-spin rounded-full border-2 border-[var(--background)] border-t-transparent" />
                        ) : (
                            <>
                                Reset password
                                <ArrowRight className="w-4 h-4 ml-1" />
                            </>
                        )}
                    </button>
                </form>
            ) : (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center py-8 px-4 border border-[var(--border)] bg-[var(--card)] shadow-sm rounded-xl relative overflow-hidden"
                >
                    <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400 to-cyan-400" />
                    <div className="mx-auto w-12 h-12 bg-emerald-500/10 rounded-full flex items-center justify-center mb-4 border border-emerald-500/20">
                        <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                    </div>
                    <h3 className="text-lg font-semibold text-[var(--foreground)] mb-2">Password reset</h3>
                    <p className="text-sm text-[var(--muted-foreground)] mb-8">
                        Your password has been successfully reset. Click below to log in magically.
                    </p>
                    <Link href="/login" className="flex w-full justify-center items-center gap-2 rounded-lg bg-[var(--primary)] text-white px-4 py-3 text-sm font-semibold hover:bg-[var(--primary)]/90 transition-all">
                        Continue to Login
                    </Link>
                </motion.div>
            )}
        </motion.div>
    );
}
