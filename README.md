<div align="center">

# 🎓 Smart Campus ERP

### AI-Powered Enterprise Academic Management Platform

A production-ready Full Stack ERP platform designed for modern colleges and universities. The system provides dedicated portals for **Students**, **Faculty**, and **Administrators**, along with AI-powered academic tools, attendance tracking, study resources, placement assistance, and role-based access control.

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-336791?style=for-the-badge&logo=postgresql)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma)
![License](https://img.shields.io/badge/License-MIT-success?style=for-the-badge)

</div>

---

# 📖 Overview

Smart Campus ERP is an AI-powered academic management platform built to simplify campus operations through dedicated portals for Students, Faculty, and Administrators.

The platform combines modern UI/UX, secure authentication, AI-powered academic assistance, and centralized academic management into a single enterprise-grade application.

---

# ✨ Features

## 👨‍🎓 Student Portal

- Secure Student Authentication
- Student Dashboard
- Attendance Tracker
- Timetable Management
- Semester-wise Subjects
- Lecture Notes
- Study Materials
- Previous Year Question Papers (PYQs)
- Academic Progress Overview
- Notifications
- Profile Management

---

## 👨‍🏫 Faculty Portal

- Secure Faculty Authentication
- Faculty Dashboard
- Assigned Subjects
- Assigned Students
- Attendance Management
- Upload Lecture Notes
- Upload Study Materials
- PYQ Management
- Student Performance Monitoring
- Faculty Announcements

---

## 👨‍💼 Admin Portal

- Secure Admin Authentication
- Student Management
- Faculty Management
- Department Management
- Subject Management
- Semester Management
- Timetable Management
- Reports & Analytics
- Role-Based Access Control

---

# 🤖 AI Academic Suite

The platform includes multiple AI-powered academic tools:

- AI Study Planner
- AI PDF Summarizer
- AI Quiz Generator
- AI PYQ Analyzer
- AI Doubt Solver
- Resume Analyzer
- Placement Assistant

---

# 🔐 Authentication & Security

- JWT Authentication
- Refresh Token Support
- Role-Based Authentication
- Protected Routes
- Student Portal Protection
- Faculty Portal Protection
- Admin Portal Protection
- Secure API Access

---

# 🎨 UI & Design

- Premium Enterprise UI
- Fully Responsive Design
- Dark Theme
- Emerald + Teal Accent System
- Framer Motion Animations
- Modern Dashboard
- Smooth Page Transitions
- Glassmorphism Components
- Professional Login Experience

---

# 🛠 Tech Stack

## Frontend

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React
- React Router
- Axios

---

## Backend

- Node.js
- Express.js
- Prisma ORM
- PostgreSQL
- JWT Authentication
- REST APIs

---

## AI

- Google Gemini API

---

## Deployment

- Vercel
- Render

---

# 📂 Project Structure

```text
Smart-Campus-ERP/

├── backend/
│
│   ├── prisma/
│   │
│   ├── src/
│   │
│   ├── modules/
│   │
│   ├── common/
│   │
│   ├── middleware/
│   │
│   ├── routes/
│   │
│   ├── utils/
│   │
│   └── server.ts
│
└── frontend/
    │
    ├── src/
    │
    ├── assets/
    │
    ├── components/
    │
    ├── features/
    │
    ├── hooks/
    │
    ├── layouts/
    │
    ├── pages/
    │
    ├── routes/
    │
    ├── services/
    │
    ├── store/
    │
    ├── utils/
    │
    └── App.tsx
```

---

# ⚙ Environment Variables

## Backend (.env)

```env
PORT=5000

NODE_ENV=development

DATABASE_URL=

JWT_ACCESS_SECRET=

JWT_REFRESH_SECRET=

JWT_ACCESS_EXPIRY=15m

JWT_REFRESH_EXPIRY=7d

AI_PROVIDER=gemini

GEMINI_API_KEY=
```

---

## Frontend (.env.local)

```env
VITE_API_URL=http://localhost:5000/api
```

---

# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/AK-tech18/Smart-Campus-ERP.git
```

---

## Backend

```bash
cd backend

npm install

npx prisma db push

npm run dev
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

---

# 🏗 Production Build

## Frontend

```bash
npm run build
```

---

## Backend

```bash
npm run build

npm run start
```

---

# 🌐 Deployment

## Frontend

Deploy using:

- Vercel
- Netlify
- Cloudflare Pages

Build Command

```bash
npm run build
```

Output Directory

```text
dist
```

---

## Backend

Deploy using:

- Render
- Railway
- Docker

Start Command

```bash
npm install

npx prisma db push

npm run build

npm run start
```

---

# 📈 Highlights

- Enterprise Grade Architecture
- AI-Powered Academic Platform
- Role-Based Authentication
- JWT Security
- Modern UI/UX
- Responsive Design
- RESTful APIs
- Prisma ORM
- PostgreSQL Database
- Modular Folder Structure
- Scalable Codebase
- Production Ready

---

# 🔮 Future Scope

- Real-Time Notifications
- Assignment Submission
- Online Examination
- Student Messaging
- Mobile Application
- AI Chatbot
- Analytics Dashboard
- Multi-College Support

---

# 👨‍💻 Author

**Aditya Kaushal**

B.Tech Computer Science Engineering

GitHub:
https://github.com/AK-tech18

LinkedIn:
(Add your LinkedIn Profile)

---

# 📄 License

This project is licensed under the MIT License.

---

<div align="center">

### ⭐ If you found this project helpful, consider giving it a Star!

Made with ❤️ using React, Node.js, PostgreSQL & AI

</div>