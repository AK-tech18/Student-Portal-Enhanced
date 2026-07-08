# 💻 Student Portal Enhanced - Frontend Client

This is the web client application for the Student Portal, built using **React 19, Vite, TypeScript, and Tailwind CSS**.

## 🚀 Key Features

*   **Authentication & Access Control**: Secure login, registration, email verification, and role-based routing (Student vs. Admin layouts).
*   **Academic Dashboard**: Real-time rendering of GPA trends (using Recharts), attendance rate trackers, daily class timetables, and campus notifications.
*   **Study Materials & Notes**: Direct download of peer-reviewed PDF notes, ZIP code resources, and external YouTube tutorials, with search filters and a bookmark manager.
*   **AI Study Advisor**: Interactive generative AI Chat interface, personalized study planner, and CV/Resume feedback helper.
*   **Production Hardening**: Offline connection interception fallbacks, global Error Boundary handlers, and lazy-loaded routing splitting bundle size by 50%+.

---

## ⚙️ Development Instructions

### 1. Configure Environment Variables
Create `frontend/.env.local`:
```env
VITE_API_URL="http://localhost:5000/api"
```

### 2. Run Local Dev Server
```bash
npm install
npm run dev
```
Open `http://localhost:5173/` in your browser.

---

## 📦 Production Builds & Verification

To compile TypeScript and compile production-ready chunks:
```bash
# Build
npm run build

# Lint checks
npm run lint

# Preview build locally
npm run preview
```
All production files are outputted to the `dist/` directory.
