# FlowBoard
### A Full-Stack SaaS Project Management Platform

FlowBoard is a high-performance productivity engine designed for high-velocity teams. It provides a seamless, real-time experience for managing tasks, tracking sprint progress, and visualizing team productivity through an intuitive, modern interface.

---

## 🚀 Key Features

- **Dynamic Analytics Dashboard**: Real-time insights into Sprint Velocity, Task Completion rates, and Issue Distribution.
- **Interactive Kanban Board**: Advance tasks through workflows with smooth drag-and-drop interactions.
- **Task Detail Slide-overs**: Comprehensive task views with descriptions, attachments, and activity logs.
- **Timeline & Calendar View**: Visualize deadlines and swimlanes for better resource allocation.
- **Next.js 16 Power**: Leveraging the latest React 19 features, Server Components, and Server Actions for peak performance.

---

## 🛠 Tech Stack

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Database**: [SQLite](https://www.sqlite.org/) with [Prisma ORM](https://www.prisma.io/)
- **State Management**: [Zustand](https://zustand-demo.pmnd.rs/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Drag & Drop**: [@dnd-kit](https://dndkit.com/)
- **Charts**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 📸 Screenshots

### Dashboard & Analytics
![Dashboard](screenshots/dashboard.png)

### Issues Board (Kanban)
![Board](screenshots/board.png)

### Task Detail View
![Task Detail](screenshots/task_detail.png)

### Timeline & Calendar
![Calendar](screenshots/calendar.png)

---

## 🏗 Getting Started

### Prerequisites

- Node.js (Latest LTS)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/vivekbarhate007/FlowBoard-A-Full-Stack-SaaS-Project-Management-Platform.git
   cd flowboard
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up the database:
   ```bash
   npx prisma generate
   npx prisma db push
   npx prisma db seed
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

---

## 📝 License

Distributed under the MIT License.
