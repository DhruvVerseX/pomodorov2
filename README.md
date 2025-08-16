# FocusFlow - Pomodoro Timer & Task Management App

A modern, full-stack productivity application that combines the Pomodoro Technique with comprehensive task management to help you stay focused and track your progress.

![FocusFlow Landing Page](https://img.shields.io/badge/Status-Live-brightgreen)
[![Built with Next.js](https://img.shields.io/badge/Built%20with-Next.js-black?logo=next.js)](https://nextjs.org/)
[![Powered by Supabase](https://img.shields.io/badge/Powered%20by-Supabase-green?logo=supabase)](https://supabase.com/)

## ✨ Features

### 🍅 Pomodoro Timer
- **Customizable Work Sessions**: Default 25-minute focus periods with adjustable durations
- **Smart Break Management**: Automatic 5-minute short breaks and 15-minute long breaks
- **Visual Progress Tracking**: Circular progress indicator with smooth animations
- **Audio Notifications**: Sound alerts for session completions
- **Session Statistics**: Track daily, weekly, and total completed sessions

### 📋 Task Management
- **Task Creation & Organization**: Create tasks with titles and descriptions
- **Status Tracking**: Manage tasks through Pending → In Progress → Completed workflow
- **Session Integration**: Link Pomodoro sessions to specific tasks
- **Progress Analytics**: Track how many Pomodoro sessions each task required
- **CRUD Operations**: Full create, read, update, delete functionality

### 👤 User Management
- **Secure Authentication**: Email/password authentication via Supabase
- **User Profiles**: Personal dashboards with individual task lists
- **Data Privacy**: Row-level security ensures users only see their own data

### 📊 Analytics Dashboard
- **Productivity Insights**: Daily and weekly session completion charts
- **Task Analytics**: View which tasks required the most focus time
- **Progress Tracking**: Monitor your productivity trends over time
- **Recent Activity**: Quick overview of latest completed sessions

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React, TypeScript
- **Styling**: Tailwind CSS, Framer Motion animations
- **UI Components**: Shadcn/ui component library
- **Backend**: Next.js API Routes
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Deployment**: Vercel

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- A Supabase account and project

### Installation

1. **Clone the repository**
   \`\`\`bash
   git clone <your-repo-url>
   cd focusflow-pomodoro
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Set up environment variables**
   \`\`\`bash
   cp .env.example .env
   \`\`\`
   
   Fill in your Supabase credentials in `.env`:
   \`\`\`env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000
   \`\`\`

4. **Set up the database**
   
   Run the SQL scripts in your Supabase SQL editor:
   \`\`\`bash
   # First, run the initial tables setup
   scripts/01-create-tables.sql
   
   # Then, add the tasks table
   scripts/02-create-tasks-table.sql
   \`\`\`

5. **Start the development server**
   \`\`\`bash
   npm run dev
   \`\`\`

6. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

\`\`\`
├── app/
│   ├── api/                 # API routes
│   │   ├── tasks/          # Task CRUD operations
│   │   └── sessions/       # Session tracking
│   ├── auth/               # Authentication pages
│   ├── globals.css         # Global styles and design tokens
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Main page with routing logic
├── components/
│   ├── ui/                 # Reusable UI components
│   ├── dashboard.tsx       # Analytics dashboard
│   ├── landing-page.tsx    # Marketing landing page
│   ├── pomodoro-timer.tsx  # Main timer component
│   ├── task-form.tsx       # Task creation/editing form
│   └── task-table.tsx      # Task management table
├── lib/
│   ├── supabase/           # Supabase client configuration
│   └── actions.ts          # Server actions
└── scripts/                # Database setup scripts
\`\`\`

## 🔌 API Endpoints

### Tasks
- `GET /api/tasks` - Fetch all user tasks
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/[id]` - Update task (status, sessions count)
- `DELETE /api/tasks/[id]` - Delete a task

### Sessions
- `GET /api/sessions` - Fetch user session history
- `POST /api/sessions` - Record a completed session

## 🎨 Design System

The app uses a carefully crafted design system with:
- **Primary Color**: Emerald Green (#059669) for focus and productivity
- **Typography**: Clean, readable fonts with proper hierarchy
- **Animations**: Smooth Framer Motion transitions
- **Responsive Design**: Mobile-first approach with Tailwind CSS

## 🔒 Security Features

- **Row Level Security**: Database policies ensure data privacy
- **Authentication**: Secure email/password authentication
- **API Protection**: All endpoints require authentication
- **Environment Variables**: Sensitive data stored securely

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with modern web technologies for optimal performance
- Inspired by the Pomodoro Technique for enhanced productivity
- Designed with user experience and accessibility in mind

---

**Start your productivity journey today with FocusFlow!** 🚀
