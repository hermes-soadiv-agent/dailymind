# DailyMind 🌱

**Your daily mindfulness journal — 2 minutes a day to a clearer mind.**

DailyMind is a beautiful, private app for daily reflection. Every morning you receive one thoughtful question. Answer in voice or text. Over time, discover patterns in your emotional landscape and build a habit of mindfulness.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![FastAPI](https://img.shields.io/badge/FastAPI-009688?logo=fastapi)](https://fastapi.tiangolo.com)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)](https://reactjs.org)

---

## Why DailyMind?

**🧘 Just 2 minutes a day**
One question. One reflection. No journal prompts, no writing exercises, no friction.

**🔒 Completely private**
Your reflections are yours. No accounts (just an email for magic link), no analytics, no third-party SDKs.

**📊 See your emotional patterns**
Weekly mood scores, 30-day charts, streak tracking. Understand yourself over time.

**🎙️ Voice or text**
Tap to record your reflection — perfect for when typing feels like too much effort.

**✨ Beautiful, calm design**
Warm colors, breathing animations, elegant typography. The app itself feels like a moment of calm.

---

## Features

- 📝 Daily curated questions (200+ across gratitude, growth, emotions, mindfulness)
- 🎤 Voice recording with 60-second limit
- 📊 Mood tracking with beautiful charts
- 🔥 Streak tracking with milestone celebrations
- 🔄 Full reflection history with search & filter
- 🌙 Light / Dark / System theme
- 📱 Mobile-first, responsive design
- 🔗 Magic link authentication (no passwords)
- 📦 Data export as JSON
- 🐳 Docker & Docker Compose ready

---

## Quick Start

```bash
git clone https://github.com/hermes-soadiv-agent/dailymind.git
cd dailymind
docker-compose up --build
```

Open [http://localhost:3000](http://localhost:3000)

---

## Manual Installation

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # or venv\Scripts\activate on Windows
pip install -r requirements.txt

# Set environment variables
export DATABASE_URL=postgresql+asyncpg://user:pass@localhost/dailymind
export REDIS_URL=redis://localhost:6379
export SECRET_KEY=your-secret-key-here

uvicorn backend.main:app --reload --port 8000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## Architecture

```
┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│   React     │────▶│   FastAPI     │────▶│  PostgreSQL │
│   Vite      │     │   Backend     │     │             │
│   (SPA)     │◀────│              │◀────│   Redis     │
└─────────────┘     └──────────────┘     └─────────────┘
     Port 3000           Port 8000          Port 5432
```

**Frontend:** React 18 + TypeScript + Vite + Tailwind CSS + Zustand + Dexie.js (local storage)

**Backend:** Python 3.11 + FastAPI + SQLAlchemy 2.0 (async) + PostgreSQL + Redis

---

## API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/auth/magic-link` | Send magic link to email |
| GET | `/api/v1/auth/verify?token=` | Verify magic link token |
| GET | `/api/v1/me` | Get current user profile |
| PUT | `/api/v1/me` | Update profile |
| GET | `/api/v1/question/today` | Get today's question |
| GET | `/api/v1/reflections` | List reflections |
| POST | `/api/v1/reflections` | Create reflection |
| PUT | `/api/v1/reflections/{id}` | Update reflection |
| DELETE | `/api/v1/reflections/{id}` | Delete reflection |
| GET | `/api/v1/insights/weekly` | Weekly mood stats |
| GET | `/api/v1/insights/monthly` | Monthly chart data |
| GET | `/api/v1/insights/streak` | Streak information |

Full API docs at `/api/v1/docs` (Swagger UI) or `/api/v1/redoc` (ReDoc)

---

## Daily Questions

Questions are curated and organized by weekday:

| Day | Theme | Example |
|-----|-------|---------|
| Monday | Gratitude | "What are three things you're grateful for today?" |
| Tuesday | Growth | "What's one thing you learned recently?" |
| Wednesday | Mindfulness | "What does peace feel like to you right now?" |
| Thursday | Emotions | "What's the strongest emotion you're feeling this week?" |
| Friday | Reflection | "What would you tell your past self?" |
| Saturday | Creativity | "If you could create anything, what would it be?" |
| Sunday | Acceptance | "What are you learning to let go of?" |

---

## Use Cases

- **Start your morning mindfully** — 2 minutes with your coffee
- **Process difficult emotions** — writing/voice helps release
- **Track therapy progress** — see patterns over time
- **Build a gratitude habit** — proven benefits for mental health
- **Journal without writer's block** — just answer one question

---

## Deployment

### Railway

1. Create new Railway project
2. Add PostgreSQL and Redis instances
3. Deploy backend with `Dockerfile`
4. Deploy frontend with `Dockerfile.frontend`
5. Set environment variables

### Render

1. Create new Web Service for backend
2. Add PostgreSQL and Redis via Render Add-ons
3. Create new Static Site for frontend
4. Set `DATABASE_URL`, `REDIS_URL`, `SECRET_KEY`

### VPS (DigitalOcean, Hetzner, etc.)

```bash
# Clone and start
git clone https://github.com/hermes-soadiv-agent/dailymind.git
cd dailymind
docker-compose up -d

# SSL with Caddy or nginx + certbot
```

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## License

MIT © DailyMind

---

**Start your 2-minute daily habit. Your future self will thank you.**
