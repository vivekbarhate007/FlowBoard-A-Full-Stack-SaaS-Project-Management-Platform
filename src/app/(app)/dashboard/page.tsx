"use client";

import { motion } from "framer-motion";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend
} from "recharts";
import {
  ArrowUpRight,
  Activity,
  Users,
  Clock,
  CheckCircle2,
  Calendar,
  AlertCircle,
  MoreVertical,
  Flame,
  Target
} from "lucide-react";
import { cn } from "@/lib/utils";

// Mock Data
const productivityData = [
  { name: "Mon", completed: 12, added: 18 },
  { name: "Tue", completed: 24, added: 15 },
  { name: "Wed", completed: 18, added: 22 },
  { name: "Thu", completed: 30, added: 14 },
  { name: "Fri", completed: 26, added: 28 },
  { name: "Sat", completed: 14, added: 8 },
  { name: "Sun", completed: 22, added: 5 },
];

const statusData = [
  { name: 'To Do', value: 35, color: '#94a3b8' },
  { name: 'In Progress', value: 45, color: '#6366f1' },
  { name: 'In Review', value: 15, color: '#f59e0b' },
  { name: 'Done', value: 105, color: '#10b981' },
];

const teamData = [
  { name: 'Sarah', tasks: 12, efficiency: 94 },
  { name: 'Marcus', tasks: 18, efficiency: 88 },
  { name: 'Elena', tasks: 15, efficiency: 92 },
  { name: 'Chen', tasks: 22, efficiency: 85 },
];

const stats = [
  { label: "Sprint Velocity", value: "48 pts", icon: Flame, trend: "+12%", trendUp: true },
  { label: "Tasks Completed", value: "124", icon: CheckCircle2, trend: "+8.4%", trendUp: true },
  { label: "Active Members", value: "12", icon: Users, trend: "-2", trendUp: false },
  { label: "Blockers", value: "3", icon: AlertCircle, trend: "-50%", trendUp: true },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function AnalyticsDashboardPage() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8 pb-12"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 pt-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">Workspace Analytics</h1>
          <p className="text-sm text-[var(--muted-foreground)] mt-1">
            Real-time insights across all active projects and sprints.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <select className="bg-[var(--card)] border border-[var(--border)] text-sm rounded-lg px-3 py-2 text-[var(--foreground)] outline-none focus:ring-1 focus:ring-[var(--primary)] transition-shadow">
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>This Quarter</option>
          </select>
          <button className="bg-[var(--primary)] text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-[var(--primary)]/90 transition-colors shadow-sm focus:ring-2 focus:ring-[var(--primary)]/20 outline-none">
            Export Report
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div key={i} variants={itemVariants} className="rounded-xl border border-[var(--border)] bg-[var(--card)]/80 backdrop-blur-md p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-[var(--muted-foreground)]">{stat.label}</span>
              <div className="p-2 bg-[var(--accent)] rounded-lg text-[var(--muted-foreground)]">
                <stat.icon className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <h2 className="text-2xl font-bold text-[var(--foreground)]">{stat.value}</h2>
              <span className={cn(
                "text-xs font-medium flex items-center",
                stat.trendUp ? "text-emerald-500" : "text-rose-500"
              )}>
                {stat.trend} <ArrowUpRight className={cn("w-3 h-3 ml-0.5", !stat.trendUp && "rotate-90")} />
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Productivity Line Chart */}
        <motion.div variants={itemVariants} className="col-span-1 lg:col-span-2 rounded-xl border border-[var(--border)] bg-[var(--card)]/80 backdrop-blur-md p-6 shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-medium">Productivity Velocity</h3>
              <p className="text-sm text-[var(--muted-foreground)]">Tasks completed vs. added over time</p>
            </div>
            <button className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] p-1 rounded-md hover:bg-[var(--accent)] transition-colors">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>
          <div className="flex-1 min-h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={productivityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorAdded" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--muted-foreground)" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="var(--muted-foreground)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                <RechartsTooltip
                  contentStyle={{ backgroundColor: "var(--popover)", borderColor: "var(--border)", borderRadius: "8px", color: "var(--foreground)" }}
                  itemStyle={{ color: "var(--foreground)" }}
                  cursor={{ stroke: 'var(--border)', strokeWidth: 1, strokeDasharray: '4 4' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Area type="monotone" dataKey="completed" name="Completed" stroke="var(--primary)" fillOpacity={1} fill="url(#colorCompleted)" strokeWidth={2} />
                <Area type="monotone" dataKey="added" name="Added" stroke="var(--muted-foreground)" fillOpacity={1} fill="url(#colorAdded)" strokeWidth={2} strokeDasharray="4 4" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Task Status Donut Chart */}
        <motion.div variants={itemVariants} className="col-span-1 rounded-xl border border-[var(--border)] bg-[var(--card)]/80 backdrop-blur-md p-6 shadow-sm flex flex-col">
          <div className="flex flex-col gap-1 mb-2">
            <h3 className="text-lg font-medium">Issue Distribution</h3>
            <p className="text-sm text-[var(--muted-foreground)]">Current state of all active tasks</p>
          </div>
          <div className="flex-1 min-h-[250px] w-full relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip
                  contentStyle={{ backgroundColor: "var(--popover)", borderColor: "var(--border)", borderRadius: "8px" }}
                  itemStyle={{ color: "var(--foreground)" }}
                />
              </PieChart>
            </ResponsiveContainer>
            {/* Center Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-3xl font-bold text-[var(--foreground)] leading-none">200</span>
              <span className="text-xs text-[var(--muted-foreground)] mt-1">Total Issues</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-4">
            {statusData.map((status) => (
              <div key={status.name} className="flex items-center gap-2 text-sm">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: status.color }} />
                <span className="text-[var(--muted-foreground)] flex-1">{status.name}</span>
                <span className="font-medium text-[var(--foreground)]">{status.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Under Row: Team Workload, Sprint Progress, Deadlines */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Team Workload Bar Chart */}
        <motion.div variants={itemVariants} className="col-span-1 rounded-xl border border-[var(--border)] bg-[var(--card)]/80 backdrop-blur-md p-6 shadow-sm flex flex-col">
          <h3 className="text-lg font-medium mb-1">Team Workload</h3>
          <p className="text-sm text-[var(--muted-foreground)] mb-6">Active tasks currently assigned</p>
          <div className="flex-1 w-full min-h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={teamData} layout="vertical" margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} fontSize={12} stroke="var(--foreground)" width={60} />
                <RechartsTooltip
                  contentStyle={{ backgroundColor: "var(--popover)", borderColor: "var(--border)", borderRadius: "8px" }}
                  cursor={{ fill: 'var(--accent)', opacity: 0.4 }}
                />
                <Bar dataKey="tasks" fill="var(--primary)" radius={[0, 4, 4, 0]} barSize={24}>
                  {teamData.map((entry, idx) => (
                    <Cell key={`cell-${idx}`} fill={idx === 0 ? 'var(--primary)' : 'var(--primary-foreground)'} style={{ fill: 'var(--primary)', opacity: 1 - (idx * 0.2) }} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Sprint Progress Section */}
        <motion.div variants={itemVariants} className="col-span-1 border border-[var(--border)] bg-[var(--card)]/80 backdrop-blur-md rounded-xl p-6 shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-medium flex items-center gap-2">
                Sprint 42 <span className="bg-emerald-500/10 text-emerald-500 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">Active</span>
              </h3>
              <p className="text-sm text-[var(--muted-foreground)] mt-1">Oct 12 - Oct 26</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-[var(--primary)]/10 flex items-center justify-center text-[var(--primary)]">
              <Target className="w-5 h-5" />
            </div>
          </div>

          <div className="space-y-6 flex-1">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium text-[var(--foreground)]">Completion</span>
                <span className="font-bold text-[var(--primary)]">68%</span>
              </div>
              <div className="w-full h-2.5 bg-[var(--accent)] rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "68%" }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="h-full bg-[var(--primary)] rounded-full"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[var(--border)]">
              <div>
                <span className="text-xs text-[var(--muted-foreground)] uppercase font-semibold">Time Elapsed</span>
                <p className="text-lg font-medium text-[var(--foreground)] mt-1">10<span className="text-sm text-[var(--muted-foreground)]">/14 days</span></p>
              </div>
              <div>
                <span className="text-xs text-[var(--muted-foreground)] uppercase font-semibold">Scope Change</span>
                <p className="text-lg font-medium text-amber-500 mt-1">+12<span className="text-sm text-[var(--muted-foreground)]"> pts</span></p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Upcoming Deadlines */}
        <motion.div variants={itemVariants} className="col-span-1 border border-[var(--border)] bg-[var(--card)]/80 backdrop-blur-md rounded-xl p-6 shadow-sm flex flex-col">
          <h3 className="text-lg font-medium mb-1">Upcoming Deadlines</h3>
          <p className="text-sm text-[var(--muted-foreground)] mb-6">Tasks due in the next 3 days</p>

          <div className="space-y-4 flex-1">
            {[
              { id: 'FB-1042', title: 'Implement OAuth Login', due: 'Today', urgent: true },
              { id: 'FB-1048', title: 'Database Migration Script', due: 'Tomorrow', urgent: false },
              { id: 'FB-1055', title: 'Update Privacy Policy Copy', due: 'In 2 days', urgent: false },
            ].map((task) => (
              <div key={task.id} className="flex gap-3 group items-center bg-[var(--background)] p-3 rounded-lg border border-[var(--border)] hover:border-[var(--primary)]/50 transition-colors">
                <div className={cn(
                  "w-2 h-10 rounded-full",
                  task.urgent ? "bg-rose-500" : "bg-indigo-400"
                )} />
                <div className="flex-1 truncate">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-xs font-semibold text-[var(--muted-foreground)]">{task.id}</span>
                    {task.urgent && <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-rose-500/10 text-rose-500 uppercase tracking-wide">Due Soon</span>}
                  </div>
                  <p className="text-sm font-medium text-[var(--foreground)] truncate">{task.title}</p>
                </div>
                <div className="text-xs text-[var(--muted-foreground)] flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {task.due}
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 py-2 text-sm font-medium text-[var(--primary)] hover:bg-[var(--primary)]/10 rounded-lg transition-colors">
            View All Tasks
          </button>
        </motion.div>
      </div>

      {/* Activity Feed Section */}
      <motion.div variants={itemVariants} className="border border-[var(--border)] bg-[var(--card)]/80 backdrop-blur-md rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-medium mb-6">Recent Workspace Activity</h3>
        <div className="space-y-6">
          {[
            { user: 'Sarah Chen', action: 'moved', target: 'FB-2041 Build Analytics API', to: 'Done', time: '10 mins ago', color: 'emerald' },
            { user: 'Marcus Johnson', action: 'commented on', target: 'FB-1988 Form Validation Logic', to: '', time: '1 hour ago', color: 'indigo' },
            { user: 'System', action: 'deployed', target: 'v2.4.1 to Production', to: '', time: '3 hours ago', color: 'slate' },
            { user: 'Elena Rodriguez', action: 'created issue', target: 'FB-2099 Fix Dashboard Layout shift', to: 'To Do', time: '5 hours ago', color: 'amber' },
          ].map((activity, i) => (
            <div key={i} className="flex gap-4">
              <div className="relative flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-[var(--accent)] flex items-center justify-center text-xs font-bold text-[var(--foreground)] z-10 shadow-sm border border-[var(--border)]">
                  {activity.user === 'System' ? '⚡️' : activity.user.charAt(0)}
                </div>
                {i !== 3 && <div className="w-px h-full bg-[var(--border)] absolute top-8" />}
              </div>
              <div className="flex flex-col pb-2 justify-center">
                <p className="text-sm text-[var(--foreground)]">
                  <span className="font-semibold">{activity.user}</span>{' '}
                  <span className="text-[var(--muted-foreground)]">{activity.action}</span>{' '}
                  <span className="font-medium">{activity.target}</span>
                  {activity.to && <span className="text-[var(--muted-foreground)]"> to <span className="font-semibold text-[var(--foreground)]">{activity.to}</span></span>}
                </p>
                <span className="text-[11px] text-[var(--muted-foreground)] mt-1">{activity.time}</span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
