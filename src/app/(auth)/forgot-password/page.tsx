"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, MailCheck } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isSent, setIsSent] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            setIsSent(true);
        }, 1500);
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
        >
            <div className="mb-8">
                <Link href="/login" className="inline-flex items-center text-sm font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] mb-6 transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to login
                </Link>
                <h2 className="text-3xl font-bold tracking-tight text-[var(--foreground)]">Forgot password?</h2>
                <p className="text-sm text-[var(--muted-foreground)] mt-2">
                    {"No worries, we'll send you reset instructions."}
                </p>
            </div>

            {!isSent ? (
                <form onSubmit={handleSubmit} className="space-y-6">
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

                    <button
                        type="submit"
                        disabled={isLoading}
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
                    className="text-center py-6 px-4 rounded-xl border border-[var(--border)] bg-[var(--card)] shadow-sm relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/5 to-transparent" />
                    <div className="mx-auto w-12 h-12 bg-emerald-500/10 rounded-full flex items-center justify-center mb-4 border border-emerald-500/20">
                        <MailCheck className="w-6 h-6 text-emerald-500" />
                    </div>
                    <h3 className="text-lg font-semibold text-[var(--foreground)] mb-2">Check your email</h3>
                    <p className="text-sm text-[var(--muted-foreground)] mb-6">
                        We sent a password reset link to <span className="font-medium text-[var(--foreground)]">{email}</span>.
                    </p>
                    <p className="text-xs text-[var(--muted-foreground)]">
                        Didn't receive the email? <button onClick={() => setIsSent(false)} className="font-medium text-[var(--primary)] hover:underline ml-1">Click to resend</button>
                    </p>
                </motion.div>
            )}
        </motion.div>
    );
}
