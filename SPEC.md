# DailyMind — Technical Specification

## 1. Concept & Vision

**DailyMind** — a beautiful, minimalist daily mindfulness app. Every morning you get one thoughtful question. You answer in 60 seconds using voice or text. Over time, you build a personal emotional diary with mood trends, patterns, and gentle insights. No social media, no pressure, no notifications except a daily gentle nudge.

**Core value:** Making mindfulness a 2-minute daily habit, not a 2-hour weekend retreat.

**Target users:**
- People exploring meditation/self-improvement for the first time
- Burnt-out professionals who need a quick emotional reset
- Journaling enthusiasts who want more than pen and paper
- Anyone who wants to track their emotional journey without therapy costs

**Monetization:**
- Freemium: 7-day free trial, then $4.99/month
- Premium: unlimited history, deep pattern analysis, export, themes, streaks

---

## 2. Design Language

### Aesthetic
Warm, organic, calming. Think Headspace meets Linear. Light mode default (calming, not dark). Soft gradients, rounded shapes, breathing animations. The app should feel like a cozy digital sanctuary.

### Color Palette
- **Background:** `#FAF8F5` (warm off-white)
- **Surface:** `#FFFFFF`
- **Card:** `#F5F0E8` (warm cream)
- **Border:** `#E8E0D5`
- **Text primary:** `#2D2A26` (warm black)
- **Text muted:** `#8B8680`
- **Accent lavender:** `#9B8EA8` (primary brand)
- **Accent rose:** `#E8B4B8` (secondary, for emotions)
- **Accent sage:** `#A8C8B4` (success/positive)
- **Accent amber:** `#E8D4A8` (warning/neutral)
- **Mood gradient:** `#E8B4B8` → `#E8D4A8` → `#A8C8B4` (sad → neutral → happy)

### Typography
- **UI Headings:** Nunito (Google Fonts), rounded, friendly
- **Body:** Inter, clean and readable
- **Quotes/Questions:** Crimson Pro (elegant serif for the daily question)

### Motion
- Breathing animation on the main "record" button (gentle scale 1.0→1.05→1.0, 4s cycle)
- Soft fade-in for new entries (300ms ease-out)
- Smooth mood chart animations
- Confetti animation on streak milestones (3-day, 7-day, 30-day)

### Visual Assets
- Lucide icons (rounded style)
- Abstract blob shapes as decorative backgrounds
- Simple line-art illustrations for onboarding
- Emoji for mood indicators (🌱😶😐😊😄)

---

## 3. Layout & Structure

### Screen Flow
```
Splash (1s) → Onboarding (3 slides) → Home (Daily Question + Record)
                                              ↓
Home ↔ Insights ↔ History                    Record Screen
     ↓                                        ↓
Settings                                   Done Screen
```

### Home Screen
```
┌─────────────────────────────────────────┐
│  🔔  Streak: 5 days 🔥   ⚙️             │
├─────────────────────────────────────────┤
│                                         │
│  Good morning, [Name]                   │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │   Today's question:             │   │
│  │                                 │   │
│  │   "What small moment brought    │   │
│  │    you peace today?"            │   │
│  │                                 │   │
│  │   📝 Text    🎤 Voice           │   │
│  └─────────────────────────────────┘   │
│                                         │
│  Your mood: 😊                          │
│                                         │
│  ─── This week ──────────────────────── │
│  [mood mini chart: 7 dots]              │
│                                         │
└─────────────────────────────────────────┘
```

### Record Screen
```
┌─────────────────────────────────────────┐
│  ←  Your reflection                    │
├─────────────────────────────────────────┤
│                                         │
│  "What small moment brought you         │
│   peace today?"                         │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │                                 │   │
│  │   [   Type your thoughts...  ]  │   │
│  │                                 │   │
│  │   OR                            │   │
│  │                                 │   │
│  │      🎤 (breathing animation)   │   │
│  │      Tap to record (60s max)   │   │
│  │                                 │   │
│  └─────────────────────────────────┘   │
│                                         │
│  [    Save Reflection    ]              │
└─────────────────────────────────────────┘
```

### Insights Screen
```
┌─────────────────────────────────────────┐
│  Your Insights                         │
├─────────────────────────────────────────┤
│                                         │
│  Weekly mood: ████████░░ 78% positive  │
│                                         │
│  Top emotions this week:               │
│  😊 Happy (5)  😌 Calm (3)  😐 Neutral  │
│                                         │
│  Pattern: You feel calmer on weekdays  │
│  Insight: Your happiest day: Saturday  │
│                                         │
│  ─── Mood Chart (30 days) ──────────── │
│       graph line with dots              │
│                                         │
└─────────────────────────────────────────┘
```

---

## 4. Features & Interactions

### 4.1 Daily Question
- One question per day, changes at 4:00 AM local time
- 200+ curated questions across categories: gratitude, reflection, emotions, growth
- Question shown with elegant serif typography and subtle fade-in
- Questions are not random — follow a gentle weekly theme (Mon: gratitude, Tue: growth, etc.)

### 4.2 Text Entry
- Minimal textarea with placeholder "Write freely..."
- Character counter (max 500 chars for text, encourages brevity)
- Auto-save draft every 5 seconds (stored in localStorage)
- 60-second soft limit with gentle warning

### 4.3 Voice Entry
- Tap-to-record with animated breathing button
- 60-second maximum (soft limit, stops automatically)
- Waveform visualization during recording
- Playback before saving
- Re-record option
- Voice transcribed to text (optional, for search + analysis) — whisper API

### 4.4 Mood Indicator
- After saving, user selects their current mood: 🌱 (very sad) / 😶 (sad) / 😐 (neutral) / 😊 (happy) / 😄 (very happy)
- 5 emoji scale, tap to select
- Mood is stored independently of the reflection

### 4.5 Insights Dashboard
- **Weekly mood score:** percentage of positive moods (😊 + 😄)
- **Emotion breakdown:** count of each mood level
- **Patterns:** "You feel calmer on weekdays", "Your happiest day: Saturday"
- **Streaks:** consecutive days with at least one entry
- **Monthly calendar:** heatmap of mood colors
- **Reflections by mood:** filter history by mood level

### 4.6 History
- Chronological list of past reflections
- Grouped by month
- Filter by mood, search by text
- Tap to expand full reflection
- Edit reflection (text only, mood can be changed)

### 4.7 Onboarding
- 3 slides: "2 minutes a day", "Your private space", "Start your journey"
- Ask for name (optional)
- Daily reminder time preference (optional)
- End with: "Ready for your first question?"

### 4.8 Settings
- Name edit
- Daily reminder toggle + time picker
- Export data (JSON)
- Delete all data
- Theme: Light (default) / Dark / System
- Language: English (expandable)

### 4.9 Streaks & Gamification
- Streak counter on home screen
- Confetti animation at milestones: 3, 7, 14, 30, 60, 90, 180, 365 days
- Gentle encouragement if streak breaks ("Tomorrow is a new start")

### 4.10 Notifications (Premium)
- Daily reminder at chosen time
- "Time for your daily reflection" — optional, off by default

---

## 5. Component Inventory

### QuestionCard
- Serif font (Crimson Pro), centered
- Subtle fade-in animation
- Text and voice action buttons below

### RecordButton
- Large circular button (80px)
- Breathing scale animation (1.0→1.05→1.0, 4s ease-in-out infinite)
- Microphone icon centered
- Tap to start recording → icon changes to Stop
- Recording: red ring pulse animation

### MoodSelector
- 5 emoji buttons in a row
- Tap to select (selected emoji scales up + colored ring)
- Current mood displayed on home

### MoodChart
- SVG line chart (30 days)
- Gradient fill under line (mood gradient colors)
- Dot markers at each data point
- Tap dot to see that day's question + mood
- Animated draw-on effect

### StreakBadge
- Fire emoji + number
- Glow animation when streak > 7
- Gentle pulse on new streak day

### ReflectionCard
- Date (relative: "2 days ago")
- Question (smaller, muted)
- Reflection preview (first 80 chars)
- Mood emoji badge
- Expand on tap → full text

### WaveformVisualizer
- Canvas-based audio waveform
- Animated bars responding to audio amplitude
- Lavender color

---

## 6. Technical Approach

### Stack
- **Frontend:** React 18 + Vite + TypeScript
- **Styling:** Tailwind CSS + custom CSS for animations
- **State:** Zustand (lightweight, simple)
- **Storage:** IndexedDB via Dexie.js (client-side persistence)
- **Voice:** Web Audio API + MediaRecorder API
- **Transcription:** Whisper API (OpenAI) — or skip for MVP, store audio only
- **Backend (Cloud):** Python FastAPI + PostgreSQL + Redis (for streaks/scheduling)
- **Auth:** JWT, email magic link (no passwords)

### Architecture

**Self-hosted / Mobile-first (MVP):**
- Single-page React app
- All data stored in IndexedDB
- No backend required for MVP
- Export/import JSON for backup

**Cloud version (future):**
- FastAPI backend
- PostgreSQL for user data + reflections
- Redis for streaks, rate limiting, session cache
- Whisper API for transcription (or self-hosted Whisper)

### Data Model

```
User
  id: UUID (PK)
  name: String NULL
  email: String UNIQUE
  password_hash: String NULL
  created_at: DateTime
  reminder_time: Time NULL
  reminder_enabled: Boolean DEFAULT false
  theme: String DEFAULT 'light'
  streak_count: Integer DEFAULT 0
  last_entry_date: Date NULL

Reflection
  id: UUID (PK)
  user_id: UUID (FK → User)
  question_id: String
  question_text: String
  answer_text: Text NULL
  answer_audio_url: Text NULL (stored as base64 in IndexedDB, URL in cloud)
  mood: Integer (1-5)
  created_at: DateTime
  updated_at: DateTime

Question
  id: String (PK)
  text: String
  category: String (gratitude/growth/reflection/emotions)
  weekday: Integer (1-7, NULL for random)
```

### API Design (Cloud)

```
POST /api/v1/auth/magic-link     — send magic link to email
GET  /api/v1/auth/verify?token=  — verify token, return JWT

GET  /api/v1/me                  — get user profile
PUT  /api/v1/me                  — update profile (name, reminder_time, theme)

GET  /api/v1/question/today      — get today's question
GET  /api/v1/reflections         — list reflections (paginated, filterable)
POST /api/v1/reflections         — create reflection
PUT  /api/v1/reflections/{id}    — update reflection
DELETE /api/v1/reflections/{id}  — delete reflection

GET  /api/v1/insights/weekly     — weekly mood stats
GET  /api/v1/insights/monthly    — monthly mood chart data
GET  /api/v1/insights/streak     — current streak info

POST /api/v1/audio/transcribe    — upload audio, get transcription
```

### File Structure

```
dailymind/
├── SPEC.md
├── README.md
├── backend/
│   ├── main.py
│   ├── config.py
│   ├── models.py
│   ├── schemas.py
│   ├── database.py
│   ├── auth/
│   │   ├── router.py
│   │   └── magic_link.py
│   ├── reflections/
│   │   └── router.py
│   ├── insights/
│   │   └── router.py
│   └── questions/
│       └── data.py
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   ├── src/
│   │   ├── main.tsx
│   │   ├── App.tsx
│   │   ├── store/
│   │   │   └── useStore.ts
│   │   ├── db/
│   │   │   └── dexie.ts
│   │   ├── api/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── lib/
│   └── public/
└── docker-compose.yml
```

---

## 7. Non-Functional

- **Load time:** < 1.5s on 3G
- **Offline:** Works fully offline (IndexedDB)
- **Privacy:** No analytics, no tracking, no third-party SDKs in MVP
- **Accessibility:** Keyboard navigable, screen reader labels, sufficient contrast
- **i18n-ready:** String keys for all text (English only at launch)
