# Turf Rivalry

> *Every match tells a story. Every rivalry creates history.*

Private cricket community platform for managing two permanent teams, weekly series, custom tennis-ball cricket rules, ball-by-ball live scoring, career statistics, automatic awards, and a shared community gallery.

## Project Structure

```text
turf-rivvalry-v1/
├── docs/        # PRD, System Design, Database Design, API Design
├── backend/     # Node.js + Express + MongoDB + Socket.IO (Modular Monolith)
└── frontend/    # React + Vite + Redux Toolkit / RTK Query + Tailwind CSS
```

## Quick Start

### 1. Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```
Runs at `http://localhost:5000` (health check: `GET /api/v1/health`).

### 2. Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
Runs at `http://localhost:5173`.
