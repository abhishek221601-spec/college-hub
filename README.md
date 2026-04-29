# 🎓 CollegeHub — College Discovery Platform

A production-grade MVP for discovering, comparing, and predicting college admissions in India. Built with **Next.js**, **Tailwind CSS**, **Express.js**, **TypeScript**, and **SQLite**.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss)
![Express](https://img.shields.io/badge/Express-4-green?style=flat-square&logo=express)
![SQLite](https://img.shields.io/badge/SQLite-3-003B57?style=flat-square&logo=sqlite)

## ✨ Features

### 🔍 College Listing + Search
- 30 real Indian colleges (IITs, NITs, BITS, IIITs, top privates)
- Search by name, city, or state
- Filter by State and Type (Government/Private/Deemed)
- Sort by Ranking, Rating, or Name
- Pagination with page navigation

### 🏫 College Detail Page
- Overview with institution info
- Courses table with degree, duration, fees, seats
- Placement statistics (2022–2024) with top recruiters
- Student reviews with star ratings, pros & cons

### ⚖️ Compare Colleges
- Select 2–3 colleges for side-by-side comparison
- 15-parameter comparison table (Fees, Placements, Rating, Ranking, etc.)
- Course-wise fee breakdown

### 🧠 College Predictor
- Enter exam (JEE Advanced / JEE Main), rank, and category
- Get matched colleges classified as Safe 🟢, Moderate 🟡, or Reach 🔴
- Based on actual cutoff data

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 16 (App Router) + Tailwind CSS v4 |
| Backend | Express.js + TypeScript |
| Database | SQLite (better-sqlite3) |
| Font | Inter (Google Fonts) |

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/college-hub.git
cd college-hub

# Backend setup
cd backend
npm install
npm run seed    # Seeds 30 colleges with courses, placements, reviews, cutoffs
npm run dev     # Starts API on http://localhost:4000

# Frontend setup (new terminal)
cd frontend
npm install
npm run dev     # Starts app on http://localhost:3000
```

## 📁 Project Structure

```
college-hub/
├── backend/
│   ├── src/
│   │   ├── index.ts          # Express server
│   │   ├── db.ts             # SQLite schema
│   │   ├── seed.ts           # Data seeding (30 colleges)
│   │   └── routes/
│   │       ├── colleges.ts   # Listing, search, filters, detail
│   │       ├── compare.ts    # Compare 2-3 colleges
│   │       └── predictor.ts  # Rank-based prediction
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx              # College listing
│   │   │   ├── college/[id]/page.tsx # College detail
│   │   │   ├── compare/page.tsx      # Compare tool
│   │   │   └── predictor/page.tsx    # Predictor tool
│   │   ├── components/
│   │   │   ├── Navbar.tsx
│   │   │   ├── CollegeCard.tsx
│   │   │   └── Footer.tsx
│   │   └── lib/api.ts
│   └── package.json
└── README.md
```

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/colleges` | List colleges with search, filters, pagination |
| GET | `/api/colleges/filters` | Available filter values |
| GET | `/api/colleges/:id` | Full college detail with courses, placements, reviews |
| POST | `/api/compare` | Compare 2-3 colleges `{ ids: [1,2,3] }` |
| POST | `/api/predict` | Predict colleges `{ exam, rank, category }` |
| GET | `/api/predict/options` | Available exams & categories |

## 🌐 Deployment

### Backend → Render / Railway
- Build: `npm run build`
- Start: `npm start`
- SQLite DB is embedded (no external DB needed)

### Frontend → Vercel
- Framework: Next.js
- Env: `NEXT_PUBLIC_API_URL=https://your-backend.onrender.com/api`

## 📄 License
MIT
