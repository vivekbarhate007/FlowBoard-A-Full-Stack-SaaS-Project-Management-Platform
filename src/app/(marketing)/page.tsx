"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
    ArrowRight,
    CheckCircle2,
    Layers,
    LayoutDashboard,
    LineChart,
    MessageSquare,
    Shield,
    Zap,
    ChevronDown,
    Users,
    BarChart3,
    Quote
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
};

const staggerContainer = {
    animate: { transition: { staggerChildren: 0.1 } }
};

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] overflow-hidden">
            {/* Navigation */}
            <header className="sticky top-0 z-50 w-full border-b border-[var(--border)] bg-[var(--background)]/80 backdrop-blur-xl">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="flex bg-[var(--primary)] h-8 w-8 items-center justify-center rounded-lg shadow-lg shadow-[var(--primary)]/30">
                            <Layers className="h-5 w-5 text-white" />
                        </div>
                        <span className="font-semibold tracking-tight text-lg">FlowBoard</span>
                    </div>
                    <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[var(--muted-foreground)]">
                        <a href="#features" className="hover:text-[var(--foreground)] transition-colors">Features</a>
                        <a href="#workflow" className="hover:text-[var(--foreground)] transition-colors">Workflow</a>
                        <a href="#pricing" className="hover:text-[var(--foreground)] transition-colors">Pricing</a>
                        <a href="#faq" className="hover:text-[var(--foreground)] transition-colors">FAQ</a>
                    </nav>
                    <div className="flex items-center gap-4">
                        <Link href="/login" className="text-sm font-medium hover:text-[var(--primary)] transition-colors hidden md:block">
                            Log in
                        </Link>
                        <Link href="/dashboard" className="bg-[var(--foreground)] text-[var(--background)] hover:bg-[var(--foreground)]/90 px-4 py-2 rounded-full text-sm font-medium transition-colors">
                            Get Started
                        </Link>
                    </div>
                </div>
            </header>

            <main>
                {/* Hero Section */}
                <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--primary)_0%,_transparent_50%)] opacity-20" />

                    <div className="max-w-4xl mx-auto text-center relative z-10">
                        <motion.div
                            initial="initial"
                            animate="animate"
                            variants={fadeIn}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--primary)]/10 text-[var(--primary)] text-sm font-medium mb-8 border border-[var(--primary)]/20"
                        >
                            <Zap className="w-4 h-4" />
                            <span>FlowBoard 2.0 is now live</span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-[1.1]"
                        >
                            Project management for <br className="hidden md:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-600">
                                high-velocity teams
                            </span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-lg md:text-xl text-[var(--muted-foreground)] mb-12 max-w-2xl mx-auto leading-relaxed"
                        >
                            The modern standard for product development. Plan projects, track issues,
                            and collaborate seamlessly in a workspace designed for speed and clarity.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="flex flex-col sm:flex-row items-center justify-center gap-4"
                        >
                            <Link href="/dashboard" className="flex items-center w-full sm:w-auto justify-center gap-2 bg-[var(--primary)] text-white hover:bg-[var(--primary)]/90 px-8 py-4 rounded-full text-base font-semibold transition-all transform hover:scale-105 shadow-lg shadow-[var(--primary)]/25">
                                Start building free
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link href="#preview" className="flex items-center w-full sm:w-auto justify-center gap-2 bg-[var(--card)] border border-[var(--border)] hover:bg-[var(--accent)] px-8 py-4 rounded-full text-base font-semibold transition-colors">
                                Book a demo
                            </Link>
                        </motion.div>
                    </div>

                    {/* Dashboard Preview */}
                    <motion.div
                        id="preview"
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="mt-20 max-w-6xl mx-auto relative group"
                    >
                        <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />
                        <div className="relative rounded-2xl border border-[var(--border)] bg-[var(--card)]/90 backdrop-blur-2xl shadow-2xl overflow-hidden aspect-[16/9] md:aspect-[21/9]">
                            <div className="h-10 border-b border-[var(--border)] bg-[var(--background)] flex items-center px-4 gap-2">
                                <div className="flex gap-1.5">
                                    <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                                    <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                                    <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                                </div>
                                <div className="flex-1 text-center text-xs font-medium text-[var(--muted-foreground)]">flowboard.app/dashboard</div>
                            </div>

                            <div className="flex h-[calc(100%-2.5rem)]">
                                {/* Mock Sidebar */}
                                <div className="w-48 md:w-64 border-r border-[var(--border)] p-4 hidden sm:flex flex-col gap-4">
                                    <div className="h-4 w-24 bg-[var(--accent)] rounded animate-pulse" />
                                    <div className="space-y-2 mt-4">
                                        {[1, 2, 3, 4].map(i => (
                                            <div key={i} className="h-8 w-full bg-[var(--accent)]/50 rounded flex items-center px-3 gap-2">
                                                <div className="w-4 h-4 bg-[var(--border)] rounded" />
                                                <div className="h-2 w-16 bg-[var(--border)] rounded" />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                {/* Mock Content */}
                                <div className="flex-1 p-6 md:p-8 flex flex-col gap-6 bg-gradient-to-br from-transparent to-[var(--accent)]/10">
                                    <div className="flex justify-between items-center">
                                        <div className="h-8 w-48 bg-[var(--accent)] rounded animate-pulse" />
                                        <div className="h-8 w-24 bg-[var(--primary)]/20 rounded animate-pulse" />
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                        {[1, 2, 3, 4].map(i => (
                                            <div key={i} className="h-24 bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 shadow-sm flex flex-col justify-between">
                                                <div className="h-3 w-16 bg-[var(--accent)] rounded" />
                                                <div className="h-6 w-12 bg-[var(--foreground)]/10 rounded" />
                                            </div>
                                        ))}
                                    </div>
                                    <div className="flex-1 bg-[var(--card)] border border-[var(--border)] rounded-xl shadow-sm p-4 relative overflow-hidden">
                                        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[var(--primary)]/20 to-transparent" />
                                        <svg className="w-full h-full text-[var(--primary)]/40" preserveAspectRatio="none" viewBox="0 0 100 100">
                                            <path d="M0,100 C20,80 40,90 60,40 C80,0 100,50 100,100" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </section>

                {/* Trusted By */}
                <section className="py-12 border-y border-[var(--border)] bg-[var(--muted)]/30">
                    <div className="max-w-7xl mx-auto px-6 text-center">
                        <p className="text-sm font-medium text-[var(--muted-foreground)] mb-6 tracking-wide uppercase">
                            Powering the world's most innovative teams
                        </p>
                        <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                            {['Acme Corp', 'GlobalNet', 'PiedPiper', 'Hooli', 'Initech', 'Massive Dynamic'].map((company, i) => (
                                <div key={i} className="text-xl md:text-2xl font-bold font-sans tracking-tighter text-[var(--foreground)]">
                                    {company}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Features Grid */}
                <section id="features" className="py-24 px-6 md:py-32">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
                            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
                                Everything you need to ship faster
                            </h2>
                            <p className="text-xl text-[var(--muted-foreground)]">
                                Built from the ground up for speed, reliability, and enterprise scale.
                                FlowBoard replaces your disjointed toolchain.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {[
                                { icon: LayoutDashboard, title: 'Purpose-built Views', desc: 'List, board, calendar, or timeline. View your work your way.' },
                                { icon: Zap, title: 'Keyboard First', desc: 'Command menu, shortcuts, and focus modes keep your hands on the keys.' },
                                { icon: Shield, title: 'Enterprise Grade', desc: 'SSO, advanced permissions, and audit logs out of the box.' },
                                { icon: Layers, title: 'Automated Workflows', desc: 'Trigger actions based on issue states. Let the robots do the work.' },
                                { icon: LineChart, title: 'Real-time Analytics', desc: 'Velocity charts and burndowns generated automatically.' },
                                { icon: MessageSquare, title: 'Contextual Chat', desc: 'Discuss issues right where the work happens. No more context switching.' },
                            ].map((feature, i) => (
                                <motion.div
                                    key={i}
                                    initial="initial"
                                    whileInView="animate"
                                    viewport={{ once: true }}
                                    variants={{
                                        initial: { opacity: 0, y: 20 },
                                        animate: { opacity: 1, y: 0, transition: { delay: i * 0.1 } }
                                    }}
                                    className="p-8 rounded-2xl border border-[var(--border)] bg-[var(--card)] hover:bg-[var(--accent)]/50 transition-colors group cursor-default"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-[var(--primary)]/10 text-[var(--primary)] flex items-center justify-center mb-6 border border-[var(--primary)]/20 group-hover:scale-110 transition-transform">
                                        <feature.icon className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                                    <p className="text-[var(--muted-foreground)] leading-relaxed">
                                        {feature.desc}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Deep Dive Section: Kanban */}
                <section id="workflow" className="py-24 bg-[var(--card)]/50 border-t border-[var(--border)]">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="flex flex-col lg:flex-row items-center gap-16">
                            <div className="flex-1 lg:pr-12">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-sm font-medium mb-6">
                                    Superior Workflows
                                </div>
                                <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
                                    Boards that bend to your will.
                                </h2>
                                <p className="text-xl text-[var(--muted-foreground)] mb-8">
                                    Drag and drop tasks effortlessly. Group by assignee, priority, or custom fields. Our kanban boards are built on a blazingly fast custom rendering engine.
                                </p>
                                <ul className="space-y-4">
                                    {['Sub-millisecond interactions', 'Infinite horizontal scrolling', 'Customizable card fields', 'Bulk editing capabilities'].map((item, i) => (
                                        <li key={i} className="flex items-center gap-3 font-medium text-[var(--foreground)]">
                                            <CheckCircle2 className="w-5 h-5 text-[var(--primary)]" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="flex-1 w-full max-w-2xl">
                                <div className="relative rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4 md:p-6 shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
                                    <div className="absolute inset-0 bg-gradient-to-tr from-[var(--primary)]/5 to-transparent rounded-2xl pointer-events-none" />
                                    <div className="grid grid-cols-3 gap-4">
                                        {['To Do', 'In Progress', 'Done'].map((col, cIdx) => (
                                            <div key={col} className="space-y-3">
                                                <div className="text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wider">{col}</div>
                                                {[1, 2, cIdx === 1 ? null : 3].filter(Boolean).map((card, i) => (
                                                    <div key={i} className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-3 shadow-sm hover:shadow-md cursor-grab active:cursor-grabbing transition-shadow">
                                                        <div className="w-1/2 h-2 bg-[var(--accent)] rounded mb-3" />
                                                        <div className="w-full h-2 bg-[var(--accent)]/50 rounded mb-2" />
                                                        <div className="w-3/4 h-2 bg-[var(--accent)]/50 rounded" />
                                                        <div className="mt-4 flex justify-between items-center">
                                                            <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-indigo-400 to-purple-400" />
                                                            <div className="w-4 h-4 rounded-full bg-[var(--primary)]/20" />
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Collaboration & Context */}
                <section className="py-24 px-6 relative">
                    <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(ellipse_at_center,_var(--primary)_0%,_transparent_50%)] opacity-5 pointer-events-none" />
                    <div className="max-w-7xl mx-auto flex flex-col lg:flex-row-reverse items-center gap-16">
                        <div className="flex-1 lg:pl-12 space-y-8">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-500 text-sm font-medium">
                                <Users className="w-4 h-4" />
                                Real-time Collaboration
                            </div>
                            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                                Context is everything.<br /> Never lose it.
                            </h2>
                            <p className="text-xl text-[var(--muted-foreground)] leading-relaxed">
                                Stop jumping between tools. Connect discussions directly to issues, docs, and pulls. Everything your team needs to understand the "why" is in one place.
                            </p>

                            <div className="space-y-6">
                                {[
                                    { title: "Inbox that works for you", desc: "Triage notifications with keyboard shortcuts. Snooze what doesn't matter." },
                                    { title: "Threaded discussions", desc: "Keep conversations focused and actionable right inside the task." }
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-4">
                                        <div className="mt-1 flex-shrink-0 w-8 h-8 rounded-full bg-[var(--accent)] flex items-center justify-center">
                                            <CheckCircle2 className="w-4 h-4 text-[var(--primary)]" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold">{item.title}</h4>
                                            <p className="text-[var(--muted-foreground)] text-sm">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="flex-1 w-full max-w-2xl bg-[var(--card)] border border-[var(--border)] rounded-2xl shadow-2xl p-6 relative overflow-hidden group">
                            <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[var(--background)] to-transparent pointer-events-none z-10" />
                            <div className="space-y-6 animate-[marquee_10s_linear_infinite] group-hover:[animation-play-state:paused]">
                                {[...Array(3)].map((_, i) => (
                                    <div key={i} className="bg-[var(--accent)]/50 border border-[var(--border)] rounded-xl p-4 flex gap-4">
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 flex-shrink-0" />
                                        <div className="flex-1 space-y-2">
                                            <div className="flex items-center justify-between">
                                                <div className="h-4 w-24 bg-[var(--foreground)]/20 rounded" />
                                                <div className="h-3 w-12 bg-[var(--foreground)]/10 rounded" />
                                            </div>
                                            <div className="h-3 w-full bg-[var(--foreground)]/10 rounded" />
                                            <div className="h-3 w-2/3 bg-[var(--foreground)]/10 rounded" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--card)] to-transparent pointer-events-none z-10" />
                        </div>
                    </div>
                </section>

                {/* Analytics Section */}
                <section className="py-24 bg-[var(--card)]/50 border-y border-[var(--border)] px-6">
                    <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
                        <div className="flex-1 space-y-8">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 text-rose-500 text-sm font-medium">
                                <BarChart3 className="w-4 h-4" />
                                Insights & Analytics
                            </div>
                            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                                Know your velocity before the sprint ends.
                            </h2>
                            <p className="text-xl text-[var(--muted-foreground)]">
                                Automated burndowns, cycle time tracking, and customizable dashboards give you the confidence to estimate accurately. No manual spreadsheet updates needed.
                            </p>
                            <Link href="/features/analytics" className="inline-flex items-center gap-2 text-rose-500 font-semibold hover:gap-3 transition-all">
                                Explore Analytics <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>

                        <div className="flex-1 w-full relative">
                            <div className="aspect-[4/3] rounded-2xl bg-[var(--background)] border border-[var(--border)] p-6 shadow-2xl relative overflow-hidden">
                                <div className="absolute inset-0 bg-[var(--card)]/50 backdrop-blur-sm" />
                                <div className="absolute inset-0 flex items-end justify-between px-8 pt-20 pb-8 gap-4">
                                    {[40, 65, 45, 80, 55, 90, 75].map((h, i) => (
                                        <motion.div
                                            key={i}
                                            className="w-full bg-[var(--primary)] rounded-t border-t border-x border-[var(--primary)]/50 relative overflow-hidden group"
                                            initial={{ height: 0 }}
                                            whileInView={{ height: `${h}%` }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 1, delay: i * 0.1 }}
                                        >
                                            <div className="absolute inset-0 bg-gradient-to-t from-[var(--primary)]/10 to-white/20" />
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Testimonials */}
                <section className="py-24 md:py-32 px-6">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
                                Loved by the best product teams
                            </h2>
                            <p className="text-xl text-[var(--muted-foreground)] max-w-2xl mx-auto">
                                Don't just take our word for it. Hear what engineering and design leaders have to say.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                { name: "Sarah Chen", role: "VP of Product at Acme", quote: "FlowBoard changed how we ship. We cut our sprint planning meetings in half because everyone just knows what to do." },
                                { name: "Marcus Johnson", role: "Engineering Manager", quote: "The speed of the interface is entirely unmatched. Everything happens instantly. It makes Jira feel like it's from the 1990s." },
                                { name: "Elena Rodriguez", role: "Lead Designer at GlobalNet", quote: "Finally, a project management tool that designers actually enjoy using. The attention to detail in the UI is incredible." },
                            ].map((t, i) => (
                                <div key={i} className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-8 hover:border-[var(--primary)]/50 transition-colors">
                                    <Quote className="w-8 h-8 text-[var(--primary)]/20 mb-6" />
                                    <p className="text-lg mb-8 leading-relaxed">"{t.quote}"</p>
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400" />
                                        <div>
                                            <h5 className="font-semibold">{t.name}</h5>
                                            <p className="text-sm text-[var(--muted-foreground)]">{t.role}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Pricing */}
                <section id="pricing" className="py-24 px-6">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
                                Simple, transparent pricing
                            </h2>
                            <p className="text-xl text-[var(--muted-foreground)]">
                                Start for free, upgrade when you need to. No hidden fees.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                            {[
                                { name: 'Starter', price: 'Free', desc: 'Perfect for small teams and individuals.', features: ['Unlimited issues', 'Basic workflows', 'Community support'] },
                                { name: 'Pro', price: '$12', period: '/user/mo', desc: 'Advanced features for growing companies.', popular: true, features: ['Automations', 'Advanced analytics', 'Priority support', 'Custom fields'] },
                                { name: 'Enterprise', price: 'Custom', desc: 'Secure, scalable solutions for large orgs.', features: ['SSO & SAML', 'Dedicated success manager', 'SLA guarantee', 'Self-hosted option'] }
                            ].map((plan, i) => (
                                <div key={i} className={cn(
                                    "rounded-2xl border p-8 relative flex flex-col",
                                    plan.popular ? "border-[var(--primary)] bg-[var(--primary)]/5 shadow-xl shadow-[var(--primary)]/10" : "border-[var(--border)] bg-[var(--card)]"
                                )}>
                                    {plan.popular && (
                                        <div className="absolute top-0 right-8 -translate-y-1/2 bg-[var(--primary)] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                                            Most Popular
                                        </div>
                                    )}
                                    <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                                    <div className="mb-4 flex items-baseline gap-1">
                                        <span className="text-4xl font-bold">{plan.price}</span>
                                        {plan.period && <span className="text-[var(--muted-foreground)] font-medium">{plan.period}</span>}
                                    </div>
                                    <p className="text-[var(--muted-foreground)] mb-6 text-sm">{plan.desc}</p>

                                    <Link href="/login" className={cn(
                                        "w-full py-3 rounded-xl font-semibold text-center mt-auto transition-colors",
                                        plan.popular ? "bg-[var(--primary)] text-white hover:bg-[var(--primary)]/90" : "bg-[var(--accent)] hover:bg-[var(--accent)]/80 text-[var(--foreground)]"
                                    )}>
                                        {plan.price === 'Custom' ? 'Contact Sales' : 'Get Started'}
                                    </Link>

                                    <ul className="mt-8 space-y-3">
                                        {plan.features.map((feature, fIdx) => (
                                            <li key={fIdx} className="flex items-center gap-3 text-sm">
                                                <CheckCircle2 className="w-4 h-4 text-[var(--primary)]" />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* FAQ Section */}
                <section id="faq" className="py-24 px-6 border-t border-[var(--border)] bg-[var(--card)]/30">
                    <div className="max-w-3xl mx-auto text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
                            Frequently Asked Questions
                        </h2>
                        <p className="text-xl text-[var(--muted-foreground)]">
                            Everything you need to know about the product and billing.
                        </p>
                    </div>

                    <div className="max-w-3xl mx-auto space-y-4">
                        {[
                            { q: "Can I import issues from Jira or Linear?", a: "Yes, we support one-click importing from Jira, Linear, Asana, and Trello. Your team can transition completely within an afternoon." },
                            { q: "Is there a free tier for small teams?", a: "Our Starter plan is completely free for up to 5 users and includes unlimited issues and basic workflows." },
                            { q: "Do you offer on-premise hosting?", a: "Yes, our Enterprise tier offers self-hosting options. Contact our sales team for more architecture details." },
                            { q: "How secure is FlowBoard?", a: "We maintain SOC 2 Type II compliance, encrypt all data at rest and in transit, and offer SSO/SAML out of the box for Pro and Enterprise users." }
                        ].map((faq, i) => (
                            <details key={i} className="group border border-[var(--border)] bg-[var(--card)] rounded-xl overflow-hidden">
                                <summary className="flex items-center justify-between p-6 cursor-pointer font-medium text-lg list-none [&::-webkit-details-marker]:hidden">
                                    {faq.q}
                                    <ChevronDown className="w-5 h-5 text-[var(--muted-foreground)] group-open:rotate-180 transition-transform" />
                                </summary>
                                <div className="px-6 pb-6 text-[var(--muted-foreground)] leading-relaxed">
                                    {faq.a}
                                </div>
                            </details>
                        ))}
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-24 px-6 relative overflow-hidden text-center">
                    <div className="absolute inset-0 bg-[var(--primary)]" />
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />

                    <div className="max-w-3xl mx-auto relative z-10">
                        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
                            Ready to accelerate your team?
                        </h2>
                        <p className="text-xl text-white/80 mb-10">
                            Join thousands of forward-thinking teams already using FlowBoard to ship better products faster.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <Link href="/dashboard" className="bg-white text-[var(--primary)] hover:bg-white/90 px-8 py-4 rounded-full text-lg font-bold transition-all shadow-xl">
                                Start for free
                            </Link>
                        </div>
                        <p className="text-white/60 text-sm mt-6">
                            No credit card required. Free 14-day trial on Pro plans.
                        </p>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-[var(--background)] border-t border-[var(--border)] pt-16 pb-8 px-6 text-sm text-[var(--muted-foreground)]">
                <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
                    <div className="col-span-2 md:col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="flex bg-[var(--primary)] h-6 w-6 items-center justify-center rounded shadow-sm">
                                <Layers className="h-3 w-3 text-white" />
                            </div>
                            <span className="font-semibold tracking-tight text-[var(--foreground)] text-base">FlowBoard</span>
                        </div>
                        <p className="max-w-xs mb-6">
                            Designed and built for developers and product teams who care about craft.
                        </p>
                        <div className="flex gap-4">
                            {['Twitter', 'GitHub', 'LinkedIn'].map(social => (
                                <a key={social} href="#" className="hover:text-[var(--foreground)] transition-colors">{social}</a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="font-semibold text-[var(--foreground)] mb-4">Product</h4>
                        <ul className="space-y-3">
                            {['Features', 'Integrations', 'Pricing', 'Changelog', 'Docs'].map(link => (
                                <li key={link}><a href="#" className="hover:text-[var(--foreground)] transition-colors">{link}</a></li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-[var(--foreground)] mb-4">Company</h4>
                        <ul className="space-y-3">
                            {['About Us', 'Careers', 'Blog', 'Contact'].map(link => (
                                <li key={link}><a href="#" className="hover:text-[var(--foreground)] transition-colors">{link}</a></li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-[var(--foreground)] mb-4">Legal</h4>
                        <ul className="space-y-3">
                            {['Privacy Policy', 'Terms of Service', 'Security'].map(link => (
                                <li key={link}><a href="#" className="hover:text-[var(--foreground)] transition-colors">{link}</a></li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between pt-8 border-t border-[var(--border)] gap-4">
                    <p>© {new Date().getFullYear()} FlowBoard Inc. All rights reserved.</p>
                    <div className="flex gap-6">
                        <span className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-500" />
                            All systems operational
                        </span>
                    </div>
                </div>
            </footer>
        </div>
    );
}
