<div align="center">

# AI Event Concierge Platform

[![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org)
[![Redis](https://img.shields.io/badge/Redis-7-DC382D?style=for-the-badge&logo=redis&logoColor=white)](https://redis.io)
[![Celery](https://img.shields.io/badge/Celery-5.4-37814A?style=for-the-badge&logo=celery&logoColor=white)](https://docs.celeryq.dev)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com)
[![NVIDIA NIM](https://img.shields.io/badge/NVIDIA-NIM-76B900?style=for-the-badge&logo=nvidia&logoColor=white)](https://build.nvidia.com)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-CSS%20v3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)

**A production-grade AI-powered corporate event planning platform. Describe your event in plain English and receive a tailored venue proposal in seconds - powered by NVIDIA NIM's Llama 3.3 70B.**

</div>

---

## Overview

AI Event Concierge is a full-stack web application that takes a natural language description of a corporate event and returns a structured, AI-generated venue proposal complete with venue name, location, estimated cost, and a tailored justification. Every request is processed asynchronously via Celery workers and persisted in PostgreSQL, giving users a rich searchable history of all past proposals.

---

## Architecture

```
┌─────────────────────────────────────────────┐
│           React 18 + Vite Frontend           │
│   TanStack Query · Framer Motion · shadcn    │
└──────────────────┬──────────────────────────┘
                   │ REST API
┌──────────────────▼──────────────────────────┐
│            FastAPI Backend (Python)          │
│         Pydantic v2 · CORS · Routes          │
└────────┬─────────────────┬───────────────────┘
         │                 │
┌────────▼──────┐  ┌───────▼──────────────────┐
│ Celery Worker │  │     PostgreSQL 16         │
│  + Redis 7    │  │  SQLAlchemy 2 · Alembic   │
└────────┬──────┘  └──────────────────────────┘
         │
┌────────▼──────┐
│  NVIDIA NIM   │
│ Llama 3.3 70B │
└───────────────┘
```

---

## Features

### AI Intelligence

- Natural language event description → structured venue proposal
- Powered by **NVIDIA NIM** (Llama 3.3 70B Instruct) via OpenAI-compatible API
- Smart deduplication - suggests a different venue if the same event has been submitted before
- Structured JSON response enforced via prompt engineering

### Data Persistence

- Every request and AI response stored in **PostgreSQL**
- Full proposal history persists across sessions and page refreshes
- Schema versioning via **Alembic** migrations
- Save, rate (1–5 stars), and delete proposals - all persisted to DB

### Async Processing

- Non-blocking AI calls via **Celery + Redis** task queue
- Frontend polls for completion every 2 seconds via TanStack Query
- Automatic retry logic (3 retries with 5s backoff) on task failure

### Frontend UX

- Real-time loading animation while AI processes
- Expand/collapse proposal cards with smooth Framer Motion animations
- Hover-reveal action bar - bookmark, copy, share, regenerate, delete
- Star rating system (1–5) with contextual labels
- Custom toast notifications for every action
- Beautiful confirmation modal for destructive actions
- Paginated history (5 proposals per page)
- Fully responsive - mobile and desktop

---

## Tech Stack

| Layer            | Technology                                 |
| ---------------- | ------------------------------------------ |
| Frontend         | React 18, Vite, TypeScript, TailwindCSS v3 |
| State & Data     | TanStack Query v5                          |
| Animations       | Framer Motion                              |
| Backend          | FastAPI, Python 3.12, Pydantic v2          |
| AI               | NVIDIA NIM - Llama 3.3 70B Instruct        |
| Database         | PostgreSQL 16, SQLAlchemy 2.0, Alembic     |
| Task Queue       | Celery 5, Redis 7                          |
| Containerization | Docker, Docker Compose                     |

---

## Project Structure

```
ai-event-concierge/
├── backend/
│   ├── api/
│   │   └── routes/
│   │       ├── propose.py
│   │       └── history.py
│   ├── core/
│   │   ├── config.py
│   │   └── database.py
│   ├── migrations/
│   ├── schemas/
│   │   └── proposal.py
│   ├── workers/
│   │   └── tasks.py
│   ├── main.py
│   └── requirements.txt
│
└── frontend/
    └── src/
        ├── components/
        │   ├── Navbar.tsx
        │   ├── SearchBar.tsx
        │   ├── ProposalCard.tsx
        │   ├── HistoryList.tsx
        │   └── LoadingState.tsx
        ├── hooks/
        │   ├── usePropose.ts
        │   └── useHistory.ts
        ├── lib/
        │   ├── api.ts
        │   └── utils.ts
        ├── pages/
        │   └── Home.tsx
        └── types/
            └── index.ts
```

---

## API Reference

| Method   | Endpoint                           | Description                                    |
| -------- | ---------------------------------- | ---------------------------------------------- |
| `POST`   | `/api/v1/propose`                  | Submit event description, triggers Celery task |
| `GET`    | `/api/v1/propose/{id}`             | Poll proposal status and result                |
| `GET`    | `/api/v1/history`                  | Fetch all past proposals                       |
| `DELETE` | `/api/v1/history/{id}`             | Delete a proposal                              |
| `PATCH`  | `/api/v1/history/{id}/toggle-save` | Toggle bookmark status                         |
| `PATCH`  | `/api/v1/history/{id}/rate`        | Set star rating (1–5)                          |
| `GET`    | `/api/v1/health`                   | Health check                                   |

---

## Getting Started

### Prerequisites

- Python 3.12+
- Node.js 18+
- Docker Desktop

### 1. Clone the repository

```bash
git clone https://github.com/SumanKumar5/AI-event-concierge.git
cd AI-event-concierge
```

### 2. Start Docker services

```bash
docker run --name postgres-concierge \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=event_concierge \
  -p 5432:5432 -d postgres:16

docker run --name redis-concierge -p 6379:6379 -d redis:7
```

### 3. Backend setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # macOS/Linux

pip install -r requirements.txt
```

Create a `.env` file in `backend/`:

```env
DATABASE_URL=postgresql+psycopg2://postgres:postgres@localhost:5432/event_concierge
REDIS_URL=redis://localhost:6379/0
NVIDIA_API_KEY=your_nvidia_nim_api_key_here
```

Get your free NVIDIA NIM API key at [build.nvidia.com](https://build.nvidia.com/models).

### 4. Run database migrations

```bash
docker exec -it postgres-concierge psql -U postgres -d event_concierge \
  -c "ALTER TABLE proposals ADD COLUMN IF NOT EXISTS is_saved BOOLEAN DEFAULT FALSE; \
      ALTER TABLE proposals ADD COLUMN IF NOT EXISTS rating INTEGER;"
```

### 5. Start the backend

```bash
# Terminal 1 — FastAPI
uvicorn main:app --reload

# Terminal 2 — Celery Worker
celery -A workers.tasks:celery_app worker --pool=solo --loglevel=info
```

### 6. Frontend setup

```bash
cd frontend
npm install
npm run dev
```

### 7. Open the app

```
Frontend  →  http://localhost:5173
API Docs  →  http://localhost:8000/docs
```

---

## Environment Variables

| Variable         | Description                              |
| ---------------- | ---------------------------------------- |
| `DATABASE_URL`   | PostgreSQL connection string             |
| `REDIS_URL`      | Redis connection string                  |
| `NVIDIA_API_KEY` | NVIDIA NIM API key from build.nvidia.com |

---

## How It Works

1. User describes their event in plain English via the search bar
2. Frontend POSTs to `/api/v1/propose` - FastAPI creates a `pending` record in PostgreSQL
3. A Celery task is dispatched asynchronously to the Redis queue
4. The Celery worker calls NVIDIA NIM's Llama 3.3 70B with a structured prompt
5. The AI returns a JSON object with venue name, location, estimated cost, and justification
6. The worker updates the proposal record to `completed` in PostgreSQL
7. Frontend polls every 2 seconds until status changes from `pending` to `completed`
8. The proposal card renders with full details and interactive features

---

## Database Schema

```sql
proposals (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_input      TEXT NOT NULL,
  venue_name      VARCHAR,
  location        VARCHAR,
  estimated_cost  VARCHAR,
  why_it_fits     TEXT,
  status          VARCHAR DEFAULT 'pending',
  is_saved        BOOLEAN DEFAULT FALSE,
  rating          INTEGER,
  created_at      TIMESTAMPTZ DEFAULT now()
)
```

---

## Author

**Suman Kumar**

---

<div align="center">

Built with ❤️ using **NVIDIA NIM · FastAPI · PostgreSQL · React**

</div>
