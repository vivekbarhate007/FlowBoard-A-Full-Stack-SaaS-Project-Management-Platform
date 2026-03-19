"use server";

import { db } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function fetchTasks() {
    return await db.task.findMany({
        orderBy: { createdAt: "desc" },
        include: { assignee: true }
    });
}

export async function createTask(data: {
    title: string;
    description?: string;
    priority?: string;
}) {
    const customId = `FB-${Math.floor(Math.random() * 1000) + 1000}`;

    const task = await db.task.create({
        data: {
            customId,
            title: data.title,
            description: data.description,
            columnId: 'backlog',
            priority: data.priority || 'medium',
            status: 'To Do',
        },
    });

    revalidatePath('/issues');
    revalidatePath('/my-tasks');
    return task;
}
