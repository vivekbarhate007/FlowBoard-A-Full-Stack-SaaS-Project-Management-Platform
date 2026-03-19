import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    const vb = await prisma.user.create({
        data: {
            email: 'vivek@flowboard.app',
            name: 'Vivek Barhate',
            avatarUrl: null,
            color: 'bg-blue-500',
            initials: 'VB'
        }
    })

    await prisma.task.create({
        data: {
            customId: "FB-1048",
            title: "Review frontend boilerplate setup",
            description: "Check the authentication boilerplate code structure and implement proper token checks.",
            columnId: "todo",
            tag: "Review",
            priority: "high",
            status: "To Do",
            dueDate: "Today",
            assigneeId: vb.id,
            isImportant: true,
            comments: 2,
        }
    })

    console.log('✅ Seed completed')
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
