# 🎓 Student Portal Enhanced Backend API

Production-grade, highly structured Node.js / Express / TypeScript backend for the Student Portal Enhanced.

## 🏛️ System Architecture

The project follows clean architecture principles with a modular, domain-driven structure.

```mermaid
graph TD
    Client(Web / Mobile Application) -->|HTTP / JSON / Form-Data| Router[Express Router]
    Router -->|Middlewares: Auth, Rate Limiter, Validation| Controller[Module Controllers]
    Controller -->|Use Cases| Service[Domain Services]
    Service -->|Data Mapping & Queries| Repository[Data Repositories]
    Repository -->|ORM| Prisma[Prisma ORM]
    Prisma -->|Query| Database[(PostgreSQL DB)]
    
    Service -->|Local/S3/Cloudinary| Storage[Storage Service]
    Service -->|Nodemailer| Email[Email Service]
```

---

## 📁 Folder Structure

```text
src/
├── common/             # Shared utilities and global middleware
│   ├── middleware/     # Auth, error, rate-limiter, and validation middleware
│   └── utils/          # JWT, password, and custom error helpers
├── config/             # Config files (environment variables, db, logger, swagger)
├── modules/            # Domain-driven modules
│   ├── auth/           # Authentication endpoints, controllers, services, validation
│   ├── user/           # User modules
│   ├── student/        # Student profile management
│   ├── academicGoal/   # Goal setting and tracking
│   ├── attendance/     # Attendance recording and analytics
│   ├── note/           # Study notes upload and bookmarks
│   ├── pyq/            # Previous Year Questions
│   ├── studyMaterial/  # PPTs, PDFs, and Lab manuals
│   ├── announcement/   # Institutional notifications
│   ├── timetable/      # Schedules and room timetables
│   ├── dashboard/      # Unified student dashboard data
│   ├── ai/             # AI integration (Insight engine, Chat, study planning)
│   ├── storage/        # Cloudinary/S3/Local file uploads
│   ├── notification/   # In-app database notifications
│   └── admin/          # Institutional analytics and reporting
├── routes/             # Core router mapping API sub-routes
├── app.ts              # Express application assembly
└── server.ts           # Graceful bootstrapping and server process entry
```

---

## ⚙️ Environment Variables

Copy `.env.example` to `.env` and fill in your secrets:

| Variable | Type | Description | Default / Example |
| :--- | :--- | :--- | :--- |
| `PORT` | number | Server listening port | `5000` |
| `NODE_ENV` | string | Running environment (`development`, `staging`, `production`, `test`) | `development` |
| `DATABASE_URL` | string | PostgreSQL database connection URL | `postgresql://postgres:postgres@localhost:5432/student_portal?schema=public` |
| `JWT_ACCESS_SECRET` | string | Secret key for access token signing | `super-secret-access-key` |
| `JWT_REFRESH_SECRET` | string | Secret key for refresh token signing | `super-secret-refresh-key` |
| `JWT_ACCESS_EXPIRY` | string | Access token validation window | `15m` |
| `JWT_REFRESH_EXPIRY` | string | Refresh token validation window | `7d` |
| `STORAGE_PROVIDER` | string | File upload target strategy (`local`, `cloudinary`, `s3`) | `local` |
| `S3_BUCKET` | string | S3 bucket name (if using `s3` provider) | `student-portal-bucket` |
| `AI_PROVIDER` | string | AI engine provider (`mock`, `gemini`, `openai`) | `mock` |
| `GEMINI_API_KEY` | string | Gemini API Key for model queries | `AIzaSy...` |
| `OPENAI_API_KEY` | string | OpenAI API Key for model queries | `sk-proj-...` |
| `SMTP_HOST` | string | SMTP server host address | `smtp.mailtrap.io` |
| `SMTP_PORT` | string | SMTP server connection port | `2525` |
| `SMTP_USER` | string | SMTP username | `user_id` |
| `SMTP_PASS` | string | SMTP password | `user_password` |

---

## 📖 API Documentation

The complete API Documentation is served dynamically via Swagger UI.

- **Docs Endpoint**: `GET /api/docs` (Swagger UI HTML)
- **OpenAPI Schema**: `GET /api/docs-json` (Raw OpenAPI spec)

### Primary API Resource Routes

*   **Auth**: `/api/auth` (`/register`, `/login`, `/refresh`, `/logout`)
*   **Students**: `/api/students` (profile retrieval, edits)
*   **AI**: `/api/ai` (`/analyze-pyqs`, `/chat`, `/study-plan`, `/logs`)
*   **Storage**: `/api/storage` (`/upload`, `/profile-picture`, `/signed-url/:key`)
*   **Notifications**: `/api/notifications` (`/`, `/unread-count`, `/:id/read`)
*   **Admin**: `/api/admin/analytics` (aggregations and institutional insights)

---

## 🚀 Deployment Guide

### 1. Docker Compose (Self-Hosted)
Build and run the entire stack (PostgreSQL + API application) with persistent volume storage:
```bash
docker-compose up -d --build
```

### 2. Railway / Render
1. Connect this repository to Render/Railway.
2. Setup database addon for **PostgreSQL**.
3. Set the required **Environment Variables** in the service dashboard settings.
4. Set Build Command: `npm install && npx prisma generate && npm run build`
5. Set Start Command: `npx prisma db push && npm run start`

### 3. Ubuntu VPS
Install Node.js 20+, PostgreSQL, and PM2:
```bash
sudo apt update
sudo apt install -y nodejs npm postgresql
sudo npm install -g pm2

# Clone repository & install dependencies
git clone https://github.com/your-username/student-portal.git
cd student-portal/backend
npm install
npx prisma generate

# Start server
pm2 start dist/server.js --name student-portal-api
```
