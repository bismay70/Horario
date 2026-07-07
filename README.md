# Horario – AI Social Media Scheduling Platform

![Dashboard Placeholder](screenshot1_placeholder.png)
*(Placeholder for Dashboard Screenshot)*

> Horario is a platform that allows you to create social media scheduling for every platform in seconds.

## 🗝️ Key Features

* 🔐 Authentication with **Clerk**
* 🔗 Connect and manage social media accounts
* 📱 Multiple social media channel support
* 📝 Create and manage posts
* 🤖 AI Assistant to generate, shorten, rephrase, and expand posts
* 👀 Custom preview components for each channel
* 📅 Calendar & List View
* ⏰ Automated post scheduling with cron jobs
* 📌 Kanban board for organizing content ideas
* ✨ AI-powered content idea generation
* 🌐 Built with **Next.js, React, Inngest, Clerk & Insforge**
* 🎨 Styled with **Tailwind CSS + Shadcn/UI**
* 🚀 Full-stack and deployment-ready

---

## 📂 Directory Structure

```
.
├── app/                  # Next.js App Router files
│   ├── (routes)/         # Application routes (Dashboard, Landing, etc.)
│   ├── api/              # API endpoints
│   ├── sign-in/          # Clerk Sign In
│   ├── sign-up/          # Clerk Sign Up
│   ├── globals.css       # Global styles (Tailwind, Shadcn themes)
│   └── layout.tsx        # Root layout with providers
├── components/           # Reusable UI components (Shadcn, etc.)
├── constants/            # App constants and configurations
├── hooks/                # Custom React hooks
├── inngest/              # Inngest background jobs and functions
├── lib/                  # Utility functions and library configurations
├── public/               # Static assets
└── types/                # TypeScript type definitions
```

---

## 🚀 Getting Started

1. **Clone the repository and install dependencies:**
   ```bash
   npm install
   ```

2. **Set up Environment Variables:**
   Rename `.env.example` to `.env.local` and add your API keys (Clerk, Insforge, Twitter, etc.).

3. **Run the Development Server:**
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

![Planner Placeholder](screenshot2_placeholder.png)
*(Placeholder for Planner/Calendar Screenshot)*
