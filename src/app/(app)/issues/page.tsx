"use client";

import React, { useState, useMemo } from 'react';
import {
    DndContext,
    DragOverlay,
    closestCorners,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragStartEvent,
    DragOverEvent,
    DragEndEvent,
    defaultDropAnimationSideEffects,
} from '@dnd-kit/core';
import {
    SortableContext,
    arrayMove,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
    useSortable
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
    Plus,
    Search,
    Filter,
    ArrowUpDown,
    MoreHorizontal,
    Calendar,
    MessageSquare,
    Paperclip,
    CheckSquare,
    Clock,
    AlertCircle,
    Users,
    X,
    AlignLeft,
    ChevronRight,
    Send,
    Link as LinkIcon,
    Smile
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

// --- Types ---
type Priority = 'low' | 'medium' | 'high' | 'urgent';
type ColumnId = 'backlog' | 'todo' | 'in-progress' | 'review' | 'done';

interface Task {
    id: string;
    columnId: ColumnId;
    title: string;
    tag: string;
    priority: Priority;
    dueDate: string;
    assignee: { name: string; avatarUrl?: string; initials: string; color: string };
    comments: number;
    attachments: number;
    checklist: { completed: number; total: number };
}

interface Column {
    id: ColumnId;
    title: string;
}

// --- Data ---
const defaultCols: Column[] = [
    { id: 'backlog', title: 'Backlog' },
    { id: 'todo', title: 'To Do' },
    { id: 'in-progress', title: 'In Progress' },
    { id: 'review', title: 'Review' },
    { id: 'done', title: 'Done' },
];

const mockTasks: Task[] = [
    {
        id: 'FB-101',
        columnId: 'todo',
        title: 'Implement OAuth user authentication flows',
        tag: 'Feature',
        priority: 'high',
        dueDate: 'Oct 15',
        assignee: { name: 'Sarah Chen', initials: 'SC', color: 'bg-emerald-500' },
        comments: 4,
        attachments: 2,
        checklist: { completed: 2, total: 5 },
    },
    {
        id: 'FB-102',
        columnId: 'in-progress',
        title: 'Design system tokens update in Figma',
        tag: 'Design',
        priority: 'medium',
        dueDate: 'Oct 12',
        assignee: { name: 'Elena R', initials: 'ER', color: 'bg-purple-500' },
        comments: 12,
        attachments: 5,
        checklist: { completed: 4, total: 4 },
    },
    {
        id: 'FB-103',
        columnId: 'backlog',
        title: 'Migration to new database schema',
        tag: 'Infra',
        priority: 'urgent',
        dueDate: 'Oct 20',
        assignee: { name: 'Marcus J', initials: 'MJ', color: 'bg-blue-500' },
        comments: 0,
        attachments: 0,
        checklist: { completed: 0, total: 10 },
    },
    {
        id: 'FB-104',
        columnId: 'todo',
        title: 'Fix race condition in checkout service',
        tag: 'Bug',
        priority: 'urgent',
        dueDate: 'Oct 11',
        assignee: { name: 'Chen W', initials: 'CW', color: 'bg-rose-500' },
        comments: 2,
        attachments: 1,
        checklist: { completed: 1, total: 2 },
    },
    {
        id: 'FB-105',
        columnId: 'review',
        title: 'Landing page copy update',
        tag: 'Marketing',
        priority: 'low',
        dueDate: 'Oct 14',
        assignee: { name: 'Sarah Chen', initials: 'SC', color: 'bg-emerald-500' },
        comments: 8,
        attachments: 0,
        checklist: { completed: 1, total: 1 },
    },
    {
        id: 'FB-106',
        columnId: 'done',
        title: 'Setup CI/CD pipeline for frontend',
        tag: 'DevOps',
        priority: 'high',
        dueDate: 'Oct 09',
        assignee: { name: 'Marcus J', initials: 'MJ', color: 'bg-blue-500' },
        comments: 3,
        attachments: 0,
        checklist: { completed: 8, total: 8 },
    },
];

// --- Utilities ---
const getPriorityColor = (priority: Priority) => {
    switch (priority) {
        case 'urgent': return 'text-rose-500 bg-rose-500/10 border-rose-500/20';
        case 'high': return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
        case 'medium': return 'text-blue-500 bg-blue-500/10 border-blue-500/20';
        case 'low': return 'text-slate-500 bg-slate-500/10 border-slate-500/20';
    }
};

const getPriorityIcon = (priority: Priority) => {
    switch (priority) {
        case 'urgent': return <AlertCircle className="w-3 h-3" />;
        case 'high': return <ArrowUpDown className="w-3 h-3" />;
        case 'medium': return <ArrowUpDown className="w-3 h-3" />;
        case 'low': return <ArrowUpDown className="w-3 h-3" />;
    }
};

// --- Components ---

function TaskCard({ task, isDragging, onClick }: { task: Task; isDragging?: boolean; onClick?: () => void }) {
    const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
        id: task.id,
        data: {
            type: 'Task',
            task,
        },
    });

    const style = {
        transition,
        transform: CSS.Transform.toString(transform),
    };

    if (isDragging) {
        return (
            <div
                ref={setNodeRef}
                style={style}
                className="opacity-30 border-2 border-dashed border-[var(--primary)] rounded-xl h-[160px] w-full"
            />
        );
    }

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            onClick={onClick}
            className={cn(
                "bg-[var(--card)] border border-[var(--border)] relative rounded-xl p-4 shadow-sm hover:shadow-md hover:border-[var(--primary)]/50 transition-all cursor-grab active:cursor-grabbing group mb-3 outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
            )}
        >
            <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-[var(--muted-foreground)] group-hover:text-[var(--primary)] transition-colors">{task.id}</span>
                    <span className={cn("text-[10px] px-2 py-0.5 rounded-full font-medium border uppercase tracking-wider", getPriorityColor(task.priority))}>
                        {task.priority}
                    </span>
                </div>
                <button className="text-[var(--muted-foreground)] opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[var(--accent)] p-1 rounded">
                    <MoreHorizontal className="w-4 h-4" />
                </button>
            </div>

            <h4 className="text-sm font-semibold text-[var(--foreground)] mb-3 leading-snug">
                {task.title}
            </h4>

            <div className="flex flex-wrap gap-2 mb-4">
                <span className="text-xs bg-[var(--accent)] text-[var(--foreground)] px-2 py-1 rounded-md font-medium">
                    {task.tag}
                </span>
            </div>

            <div className="flex items-center justify-between text-[var(--muted-foreground)] text-xs mt-auto pt-4 border-t border-[var(--border)]">
                <div className="flex items-center gap-3">
                    {task.comments > 0 && (
                        <div className="flex items-center gap-1 hover:text-[var(--foreground)] transition-colors">
                            <MessageSquare className="w-3.5 h-3.5" />
                            <span>{task.comments}</span>
                        </div>
                    )}
                    {task.attachments > 0 && (
                        <div className="flex items-center gap-1 hover:text-[var(--foreground)] transition-colors">
                            <Paperclip className="w-3.5 h-3.5" />
                            <span>{task.attachments}</span>
                        </div>
                    )}
                    {task.checklist.total > 0 && (
                        <div className={cn(
                            "flex items-center gap-1",
                            task.checklist.total === task.checklist.completed && "text-emerald-500"
                        )}>
                            <CheckSquare className="w-3.5 h-3.5" />
                            <span>{task.checklist.completed}/{task.checklist.total}</span>
                        </div>
                    )}
                </div>

                <div className="flex items-center gap-2">
                    {task.dueDate && (
                        <div className={cn(
                            "flex items-center gap-1",
                            task.dueDate.includes('11') || task.dueDate.includes('12') ? "text-rose-500" : ""
                        )}>
                            <Clock className="w-3.5 h-3.5" />
                            <span>{task.dueDate}</span>
                        </div>
                    )}
                    <div className={cn("w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white shadow-sm ring-2 ring-[var(--background)]", task.assignee.color)}>
                        {task.assignee.initials}
                    </div>
                </div>
            </div>
        </div>
    );
}

function Column({ col, tasks, onTaskClick }: { col: Column; tasks: Task[], onTaskClick: (t: Task) => void }) {
    const { setNodeRef } = useSortable({
        id: col.id,
        data: {
            type: 'Column',
            col,
        },
    });

    return (
        <div
            className="flex flex-col flex-shrink-0 w-[320px]"
        >
            <div className="flex items-center justify-between mb-4 px-1">
                <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-[var(--foreground)]">{col.title}</h3>
                    <span className="bg-[var(--accent)] text-[var(--muted-foreground)] text-xs font-medium px-2 py-0.5 rounded-full">
                        {tasks.length}
                    </span>
                </div>
                <div className="flex items-center gap-1">
                    <button className="p-1 hover:bg-[var(--accent)] rounded text-[var(--muted-foreground)] transition-colors">
                        <Plus className="w-4 h-4" />
                    </button>
                    <button className="p-1 hover:bg-[var(--accent)] rounded text-[var(--muted-foreground)] transition-colors">
                        <MoreHorizontal className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <div
                ref={setNodeRef}
                className="flex-1 bg-[var(--accent)]/30 border border-[var(--border)] rounded-2xl p-3 overflow-y-auto"
                style={{ minHeight: 'calc(100vh - 240px)' }}
            >
                <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
                    {tasks.map((task) => (
                        <TaskCard key={task.id} task={task} onClick={() => onTaskClick(task)} />
                    ))}
                </SortableContext>
            </div>
        </div>
    );
}


// --- Main Page ---
export default function IssuesBoardPage() {
    const [tasks, setTasks] = useState<Task[]>(mockTasks);
    const [activeTask, setActiveTask] = useState<Task | null>(null);
    const [selectedTask, setSelectedTask] = useState<Task | null>(null);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 3,
            },
        }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const onDragStart = (event: DragStartEvent) => {
        if (event.active.data.current?.type === 'Task') {
            setActiveTask(event.active.data.current.task);
        }
    };

    const onDragOver = (event: DragOverEvent) => {
        const { active, over } = event;
        if (!over) return;

        const activeId = active.id;
        const overId = over.id;

        if (activeId === overId) return;

        const isActiveTask = active.data.current?.type === 'Task';
        const isOverTask = over.data.current?.type === 'Task';
        const isOverColumn = over.data.current?.type === 'Column';

        if (!isActiveTask) return;

        // Dropping a Task over another Task
        if (isActiveTask && isOverTask) {
            setTasks((tasks) => {
                const activeIndex = tasks.findIndex((t) => t.id === activeId);
                const overIndex = tasks.findIndex((t) => t.id === overId);

                if (tasks[activeIndex].columnId !== tasks[overIndex].columnId) {
                    const newTasks = [...tasks];
                    newTasks[activeIndex].columnId = tasks[overIndex].columnId;
                    return arrayMove(newTasks, activeIndex, overIndex);
                }

                return arrayMove(tasks, activeIndex, overIndex);
            });
        }

        // Dropping a Task over a empty/different Column
        if (isActiveTask && isOverColumn) {
            setTasks((tasks) => {
                const activeIndex = tasks.findIndex((t) => t.id === activeId);
                const newTasks = [...tasks];
                newTasks[activeIndex].columnId = overId as ColumnId;
                return arrayMove(newTasks, activeIndex, activeIndex);
            });
        }
    };

    const onDragEnd = (event: DragEndEvent) => {
        setActiveTask(null);
        const { active, over } = event;
        if (!over) return;

        const activeId = active.id;
        const overId = over.id;

        if (activeId === overId) return;

        const isActiveTask = active.data.current?.type === 'Task';
        const isOverTask = over.data.current?.type === 'Task';

        if (isActiveTask && isOverTask) {
            setTasks((tasks) => {
                const activeIndex = tasks.findIndex((t) => t.id === activeId);
                const overIndex = tasks.findIndex((t) => t.id === overId);
                return arrayMove(tasks, activeIndex, overIndex);
            });
        }
    };

    const dropAnimation = {
        sideEffects: defaultDropAnimationSideEffects({ styles: { active: { opacity: '0.4' } } }),
    };

    const handleCreateIssue = () => {
        const newTask: Task = {
            id: `FB-${Math.floor(Math.random() * 1000) + 1000}`,
            columnId: 'backlog',
            title: 'New issue (auto-generated)',
            tag: 'Feature',
            priority: 'medium',
            dueDate: 'TBD',
            assignee: { name: 'Unassigned', initials: 'UN', color: 'bg-slate-500' },
            comments: 0,
            attachments: 0,
            checklist: { completed: 0, total: 0 },
        };
        setTasks((prev) => [newTask, ...prev]);
    };

    return (
        <div className="h-full flex flex-col pb-6">
            {/* Board Header & Controls */}
            <div className="flex flex-col gap-4 pt-4 mb-8">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">Issues</h1>
                        <p className="text-sm text-[var(--muted-foreground)] mt-1">
                            Active sprint: Beta Release Candidate
                        </p>
                    </div>
                    <button onClick={handleCreateIssue} className="flex items-center gap-2 bg-[var(--primary)] text-white px-4 py-2 rounded-lg font-semibold hover:bg-[var(--primary)]/90 transition-colors shadow-sm">
                        <Plus className="w-4 h-4" />
                        Create Issue
                    </button>
                </div>

                {/* Filter Bar */}
                <div className="flex flex-col sm:flex-row gap-3 py-2 border-b border-[var(--border)]">
                    <div className="relative w-full sm:w-72">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted-foreground)]" />
                        <input
                            type="text"
                            placeholder="Search issues..."
                            className="w-full pl-9 pr-4 py-2 bg-[var(--card)] border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] transition-all font-medium"
                        />
                    </div>

                    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 sm:pb-0">
                        <button className="flex items-center gap-2 px-3 py-2 bg-[var(--card)] border border-[var(--border)] rounded-lg text-sm font-medium hover:bg-[var(--accent)] transition-colors whitespace-nowrap">
                            <Users className="w-4 h-4 text-[var(--muted-foreground)]" />
                            Assignee
                        </button>
                        <button className="flex items-center gap-2 px-3 py-2 bg-[var(--card)] border border-[var(--border)] rounded-lg text-sm font-medium hover:bg-[var(--accent)] transition-colors whitespace-nowrap">
                            <AlertCircle className="w-4 h-4 text-[var(--muted-foreground)]" />
                            Priority
                        </button>
                        <div className="w-px h-6 bg-[var(--border)] mx-1" />
                        <button className="flex items-center gap-2 px-3 py-2 bg-[var(--card)] border border-[var(--border)] rounded-lg text-sm font-medium hover:bg-[var(--accent)] transition-colors whitespace-nowrap">
                            <Filter className="w-4 h-4 text-[var(--muted-foreground)]" />
                            Filters
                        </button>
                        <button className="flex items-center gap-2 px-3 py-2 bg-[var(--card)] border border-[var(--border)] rounded-lg text-sm font-medium hover:bg-[var(--accent)] transition-colors whitespace-nowrap">
                            <ArrowUpDown className="w-4 h-4 text-[var(--muted-foreground)]" />
                            Sort
                        </button>
                    </div>
                </div>
            </div>

            {/* Board Scroll Area */}
            <div className="flex-1 overflow-x-auto overflow-y-hidden">
                <DndContext
                    sensors={sensors}
                    collisionDetection={closestCorners}
                    onDragStart={onDragStart}
                    onDragOver={onDragOver}
                    onDragEnd={onDragEnd}
                >
                    <div className="flex gap-6 h-full items-start px-0.5 pb-4 w-max">
                        {defaultCols.map((col) => (
                            <Column
                                key={col.id}
                                col={col}
                                tasks={tasks.filter((t) => t.columnId === col.id)}
                                onTaskClick={(t) => setSelectedTask(t)}
                            />
                        ))}
                    </div>

                    <DragOverlay dropAnimation={dropAnimation}>
                        {activeTask ? <TaskCard task={activeTask} isDragging={false} /> : null}
                    </DragOverlay>
                </DndContext>
            </div>

            {/* Slide-over Modal for Task Details */}
            <AnimatePresence>
                {selectedTask && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedTask(null)}
                            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ x: '100%', opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: '100%', opacity: 0 }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            className="fixed inset-y-0 right-0 z-50 w-full max-w-2xl bg-[var(--card)] border-l border-[var(--border)] shadow-2xl flex flex-col"
                        >
                            <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border)]">
                                <div className="flex items-center gap-3">
                                    <span className="text-sm font-semibold text-[var(--muted-foreground)]">{selectedTask.id}</span>
                                    <div className="w-1 h-4 bg-[var(--border)] rounded" />
                                    <span className="text-sm font-medium hover:text-[var(--primary)] hover:underline cursor-pointer transition-all">Copy Link</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <button className="p-2 text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--accent)] rounded-lg transition-colors">
                                        <MoreHorizontal className="w-4 h-4" />
                                    </button>
                                    <button onClick={() => setSelectedTask(null)} className="p-2 text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--accent)] rounded-lg transition-colors">
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>

                            <div className="flex-1 overflow-y-auto w-full p-6 sm:p-8 space-y-8 no-scrollbar bg-[var(--background)]">
                                {/* Title */}
                                <div>
                                    <h2 className="text-2xl sm:text-3xl font-bold text-[var(--foreground)] mb-6 leading-tight">
                                        {selectedTask.title}
                                    </h2>
                                    <div className="flex flex-wrap gap-6 text-sm">
                                        <div className="flex items-center gap-3">
                                            <span className="text-[var(--muted-foreground)] w-24">Assignee</span>
                                            <div className="flex items-center gap-2 cursor-pointer hover:bg-[var(--accent)] px-2 py-1 -ml-2 rounded transition-colors group">
                                                <div className={cn("w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white shadow-sm ring-2 ring-[var(--background)]", selectedTask.assignee.color)}>
                                                    {selectedTask.assignee.initials}
                                                </div>
                                                <span className="font-medium text-[var(--foreground)] group-hover:text-[var(--primary)]">{selectedTask.assignee.name}</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="text-[var(--muted-foreground)] w-24">Status</span>
                                            <button className="flex items-center gap-2 font-medium bg-[var(--accent)] px-3 py-1 rounded-md text-[var(--foreground)] hover:bg-[var(--accent)]/80 transition-colors">
                                                {defaultCols.find(c => c.id === selectedTask.columnId)?.title}
                                                <ChevronRight className="w-3 h-3 text-[var(--muted-foreground)] rotate-90" />
                                            </button>
                                        </div>
                                        <div className="flex items-center gap-3 w-full">
                                            <span className="text-[var(--muted-foreground)] w-24">Due Date</span>
                                            <button className="flex items-center gap-2 hover:bg-[var(--accent)] px-2 py-1 -ml-2 rounded transition-colors text-[var(--foreground)] font-medium">
                                                <Calendar className="w-4 h-4 text-[var(--muted-foreground)]" />
                                                {selectedTask.dueDate || "No date set"}
                                            </button>
                                        </div>
                                        <div className="flex items-center gap-3 w-full">
                                            <span className="text-[var(--muted-foreground)] w-24">Priority</span>
                                            <button className={cn("flex items-center gap-2 px-3 py-1 rounded-md border text-xs font-semibold uppercase tracking-wider", getPriorityColor(selectedTask.priority))}>
                                                {getPriorityIcon(selectedTask.priority)}
                                                {selectedTask.priority}
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <hr className="border-[var(--border)]" />

                                {/* Description */}
                                <div>
                                    <h3 className="text-sm font-semibold text-[var(--foreground)] mb-4 flex items-center gap-2">
                                        <AlignLeft className="w-4 h-4" /> Description
                                    </h3>
                                    <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 text-sm text-[var(--foreground)] hover:border-[var(--primary)]/50 transition-colors cursor-text group">
                                        <p className="min-h-[80px] leading-relaxed text-[var(--muted-foreground)] group-hover:text-[var(--foreground)] transition-colors">
                                            We need to implement the standard OAuth login flow supporting Google and GitHub. Ensure that token rotation works seamlessly. Check the Notion spec for exact JWT lifetimes.
                                        </p>
                                    </div>
                                </div>

                                {/* Attachments */}
                                <div>
                                    <h3 className="text-sm font-semibold text-[var(--foreground)] mb-4 flex items-center gap-2">
                                        <Paperclip className="w-4 h-4" /> Attachments
                                    </h3>
                                    <div className="flex gap-4">
                                        <div className="w-24 h-24 rounded-lg bg-[var(--accent)] border border-[var(--border)] flex flex-col items-center justify-center hover:bg-[var(--border)] transition-colors cursor-pointer group">
                                            <Plus className="w-6 h-6 text-[var(--muted-foreground)] group-hover:text-[var(--foreground)] mb-1" />
                                            <span className="text-xs text-[var(--muted-foreground)] font-medium">Add</span>
                                        </div>
                                        {selectedTask.attachments > 0 && (
                                            <div className="w-24 h-24 rounded-lg overflow-hidden border border-[var(--border)] relative group cursor-pointer">
                                                <div className="absolute inset-0 bg-blue-500/20 backdrop-blur" />
                                                <div className="absolute inset-0 flex items-center justify-center font-bold text-[var(--primary)]">FIG</div>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <hr className="border-[var(--border)]" />

                                {/* Activity/Comments */}
                                <div>
                                    <h3 className="text-sm font-semibold text-[var(--foreground)] mb-6">Activity</h3>
                                    <div className="space-y-6">
                                        {/* Fake Comment 1 */}
                                        <div className="flex gap-4">
                                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-xs font-bold text-white shadow-sm ring-2 ring-[var(--background)]">
                                                ER
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className="font-semibold text-sm text-[var(--foreground)]">Elena R</span>
                                                    <span className="text-xs text-[var(--muted-foreground)]">2 hours ago</span>
                                                </div>
                                                <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl rounded-tl-none p-4 text-sm text-[var(--foreground)] shadow-sm">
                                                    I attached the new Figma iterations for this. Looks good to me, let me know if you need any asset exports.
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Comment Input Sticky Bottom */}
                            <div className="p-4 border-t border-[var(--border)] bg-[var(--card)] flex gap-4 items-center">
                                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-cyan-500 flex items-center justify-center text-xs font-bold text-white shadow-sm">
                                    VB
                                </div>
                                <div className="flex-1 relative">
                                    <input
                                        type="text"
                                        placeholder="Ask a question or post an update..."
                                        className="w-full pl-4 pr-24 py-3 bg-[var(--background)] border border-[var(--border)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)] transition-all"
                                    />
                                    <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                                        <button className="p-1.5 text-[var(--muted-foreground)] hover:text-[var(--foreground)] rounded-md transition-colors">
                                            <Smile className="w-4 h-4" />
                                        </button>
                                        <button className="p-1.5 text-[var(--muted-foreground)] hover:text-[var(--foreground)] rounded-md transition-colors">
                                            <LinkIcon className="w-4 h-4" />
                                        </button>
                                        <button className="p-1.5 bg-[var(--primary)] text-white hover:bg-[var(--primary)]/90 rounded-lg transition-colors shadow-sm ml-1">
                                            <Send className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}
