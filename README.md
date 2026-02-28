# 🎓 Career Guidance Platform

> **End-to-End Academic-to-Career Journey Engine**
> A production-ready, multi-role SaaS platform guiding students from 10th Grade through Stream Selection → Graduation → Post-Graduation → PhD → Career Placement.

[![React](https://img.shields.io/badge/React-18-blue?logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5-purple?logo=vite)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38B2AC?logo=tailwindcss)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

---

## 📋 Table of Contents

1. [System Architecture](#-system-architecture)
2. [Tech Stack](#-tech-stack)
3. [Folder Structure](#-folder-structure)
4. [User Roles](#-user-roles)
5. [Prerequisites](#-prerequisites)
6. [Installation](#-installation)
7. [Running the App](#-running-the-app)
8. [Environment Variables](#-environment-variables)
9. [Docker Deployment](#-docker-deployment)
10. [Production Deployment](#-production-deployment)
11. [AI Recommendation Algorithm](#-ai-recommendation-algorithm)
12. [API Reference](#-api-reference)
13. [Database Schema](#-database-schema)
14. [MVP Phases](#-mvp-phases)
15. [Role Access Matrix](#-role-access-matrix)
16. [Contributing](#-contributing)

---

## 🏗 System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                      CLIENT LAYER                               │
│   React 18 + Vite 5   │  Tailwind CSS 3  │  Responsive (Web/    │
│   Zustand State       │  React Query     │  Tablet / Mobile)    │
└───────────────────────────────┬─────────────────────────────────┘
                                │ HTTPS / REST
┌───────────────────────────────▼─────────────────────────────────┐
│                  API GATEWAY / BACKEND                          │
│   Node.js / Express (or FastAPI)  │  JWT Authentication         │
│   Role-Based Access Control       │  Rate Limiting / CORS       │
└──────────┬──────────────────┬─────────────────────┬─────────────┘
           │                  │                     │
    ┌──────▼─────┐   ┌────────▼───────┐   ┌─────────▼───────┐
    │ PostgreSQL │   │  Redis Cache   │   │  AI/ML Service  │
    │ (Primary DB│   │  (Sessions /   │   │  (Career Match  │
    │  + Replicas│   │   Rate Limit)  │   │   Algorithm)    │
    └────────────┘   └────────────────┘   └─────────────────┘
           │
    ┌──────▼─────────────────────────────────────┐
    │           Storage                          │
    │  AWS S3 / MinIO (Resumes, Reports, Assets) │
    └────────────────────────────────────────────┘
```

---

## 🛠 Tech Stack

### Frontend

| Package | Version | Purpose |
|---|---|---|
| React | 18.3 | UI Framework |
| Vite | 5 | Build Tool / Dev Server |
| Tailwind CSS | 3 | Utility-first Styling |
| React Router | 6 | Client-side Routing |
| Zustand | 4 | Global State Management |
| @tanstack/react-query | 5 | Server State / Caching |
| React Hook Form | 7 | Form Management |
| Zod | 3 | Schema Validation |
| Recharts | 2 | Charts & Data Viz |
| Chart.js | 4 | Advanced Charts |
| ReactFlow | 11 | Roadmap Flow Diagrams |
| Framer Motion | 11 | Animations |
| Lucide React | latest | Icons |
| Axios | 1.x | HTTP Client |
| React Hot Toast | 2 | Notifications |

### Backend (Reference Architecture)

- **Runtime**: Node.js 20 / Python 3.11
- **Framework**: Express.js / FastAPI
- **Database**: PostgreSQL 15
- **Cache**: Redis 7
- **Auth**: JWT (RS256) + bcrypt
- **Storage**: AWS S3 / MinIO
- **Email**: SendGrid / SES

---

## 📁 Folder Structure

```
career-guidance-ui/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── auth/
│   │   │   └── ProtectedRoute.jsx    # RBAC route guard
│   │   ├── common/                   # 17 reusable UI components
│   │   │   ├── StatCard.jsx
│   │   │   ├── CareerCard.jsx
│   │   │   ├── CollegeCard.jsx
│   │   │   ├── DataTable.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── Timeline.jsx
│   │   │   └── ... (17 total)
│   │   └── layout/
│   │       ├── AppLayout.jsx         # Main shell
│   │       ├── Sidebar.jsx           # Role-aware navigation
│   │       └── Header.jsx            # Top bar
│   ├── contexts/
│   │   ├── AuthContext.jsx           # JWT + RBAC authentication
│   │   ├── ThemeContext.jsx          # Dark/light mode
│   │   └── LanguageContext.jsx       # 7-language i18n
│   ├── data/
│   │   ├── academicData.js           # Streams, Degrees, Careers, Exams, Institutions
│   │   └── assessmentData.js         # Personality types, test questions
│   ├── pages/
│   │   ├── Landing.jsx               # Marketing homepage
│   │   ├── NotFound.jsx              # 404
│   │   ├── Unauthorized.jsx          # 403
│   │   ├── auth/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── ForgotPassword.jsx
│   │   │   └── ResetPassword.jsx
│   │   ├── student/
│   │   │   ├── Dashboard.jsx         # Stats, roadmap, career matches
│   │   │   ├── Assessment.jsx        # Multi-section psychometric + aptitude
│   │   │   ├── Roadmap.jsx           # ReactFlow visual roadmap
│   │   │   ├── CareerExplorer.jsx    # Filterable career grid
│   │   │   ├── StreamSelector.jsx    # AI quiz → stream recommendation
│   │   │   ├── CollegeExplorer.jsx   # Filterable college grid
│   │   │   ├── EntranceExams.jsx     # Countdown timers + tracking
│   │   │   ├── AIAdvisor.jsx         # Chat-based AI counselor
│   │   │   ├── SkillTracker.jsx      # Skill gap visualizer
│   │   │   └── Profile.jsx           # Profile editor (4 tabs)
│   │   ├── parent/
│   │   │   ├── Dashboard.jsx
│   │   │   └── Progress.jsx
│   │   ├── counselor/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Students.jsx
│   │   │   ├── Sessions.jsx
│   │   │   └── Reports.jsx
│   │   ├── admin/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Users.jsx
│   │   │   ├── Institutions.jsx
│   │   │   ├── Content.jsx
│   │   │   ├── Analytics.jsx
│   │   │   └── Settings.jsx
│   │   └── employer/
│   │       ├── Dashboard.jsx
│   │       ├── JobListings.jsx
│   │       └── Internships.jsx
│   ├── services/
│   │   ├── apiClient.js              # Axios + interceptors
│   │   ├── authService.js            # Auth endpoints
│   │   ├── careerService.js          # Career/stream/degree APIs
│   │   ├── assessmentService.js      # Test APIs
│   │   └── aiService.js              # AI engine + local matching
│   ├── store/
│   │   └── index.js                  # Zustand stores (3 stores)
│   ├── styles/
│   │   └── globals.css               # Tailwind @layer components
│   ├── utils/
│   │   ├── helpers.js                # 20+ utility functions
│   │   └── tokenUtils.js             # JWT management
│   ├── App.jsx                       # Root + React Router config
│   └── main.jsx                      # Entry point
├── database/
│   └── schema.sql                    # PostgreSQL schema (30 tables)
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

---

## 👥 User Roles

| Role            | Description    | Key Features                                                         |
|-----------------|----------------|----------------------------------------------------------------------|
| **Student**     | Primary user   | Assessment → Roadmap → Career/College Explorer → AI Advisor → Skills |
| **Parent**      | Guardian view  | Child progress dashboard, session tracking, analytics                |
| **Counselor**   | Career advisor | Student pipeline, session scheduling, note-taking, PDF reports       |
| **Employer**    | Company        | Post jobs/internships, review applicants with AI match scores        |
| **Admin**       | Platform admin | User management, content, analytics, system settings                 |
| **Super Admin** | Root access    | All admin powers + roles, billing, infrastructure                    |

### Demo Login Accounts

| Role      | Email              | Password |
|-----------|--------------------|----------|
| Student   | student@demo.com   | demo1234 |
| Parent    | parent@demo.com    | demo1234 |
| Counselor | counselor@demo.com | demo1234 |
| Employer  | employer@demo.com  | demo1234 |
| Admin     | admin@demo.com     | demo1234 |

---

## ✅ Prerequisites

| Tool    | Minimum Version | Check            |
|---------|-----------------|------------------|
| Node.js | 18.0.0          | `node --version` |
| npm     | 9.0.0           | `npm --version`  |
| Git     | 2.x             | `git --version`  |

> **Optional** (for backend + database):
> - PostgreSQL 15+
> - Redis 7+
> - Docker 24+ and Docker Compose 2.20+

---

## 📦 Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-org/career-guidance-ui.git
cd career-guidance-ui

# 2. Install dependencies
npm install

# 3. Copy environment file
cp .env.example .env

# 4. Edit environment variables (see section below)
notepad .env      # Windows
nano .env         # Linux / Mac
```

---

## 🚀 Running the App

### Start Development Server

```bash
npm run dev
# Server starts at http://localhost:3000
```

### Start with Network Access (mobile / tablet testing)

```bash
npm run dev -- --host
# Accessible from any device on the same network
```

### Stop the Server

```bash
# In the terminal running npm run dev, press:
Ctrl + C
```

### Build for Production

```bash
npm run build
# Output written to ./dist/
```

### Preview Production Build Locally

```bash
npm run preview
# Preview server starts at http://localhost:4173
```

### Run Tests

```bash
npm test
```

---

## 🌐 Environment Variables

Create `.env` at the project root (copy from `.env.example`):

```env
# ─── API ──────────────────────────────────────────
VITE_API_URL=http://localhost:8000/api/v1

# ─── App ──────────────────────────────────────────
VITE_APP_NAME=CareerGuide Pro
VITE_APP_ENV=development    # development | staging | production

# ─── Auth ─────────────────────────────────────────
VITE_JWT_KEY=your-jwt-secret-key
VITE_GOOGLE_CLIENT_ID=your-google-oauth-client-id

# ─── Features ─────────────────────────────────────
VITE_ENABLE_AI=true
VITE_ENABLE_ANALYTICS=true

# ─── Storage ──────────────────────────────────────
VITE_STORAGE_URL=https://storage.careerguide.in
```

> All `VITE_` prefixed variables are bundled into the client at build time.  
> Never put secrets (private keys, database passwords) in `VITE_` variables.

---

## 🐳 Docker Deployment

### `docker-compose.yml`

```yaml
version: '3.9'

services:
  frontend:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - "80:80"
    depends_on:
      - backend
    restart: unless-stopped

  backend:
    image: your-org/career-guidance-api:latest
    ports:
      - "8000:8000"
    environment:
      - DATABASE_URL=postgresql://postgres:password@postgres:5432/careerguide
      - REDIS_URL=redis://redis:6379
      - JWT_SECRET=your-production-jwt-secret
    depends_on:
      - postgres
      - redis
    restart: unless-stopped

  postgres:
    image: postgres:15-alpine
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./database/schema.sql:/docker-entrypoint-initdb.d/schema.sql
    environment:
      POSTGRES_DB: careerguide
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: password
    ports:
      - "5432:5432"
    restart: unless-stopped

  redis:
    image: redis:7-alpine
    volumes:
      - redis_data:/data
    ports:
      - "6379:6379"
    restart: unless-stopped

volumes:
  postgres_data:
  redis_data:
```

### `Dockerfile` (Frontend)

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### `nginx.conf`

```nginx
server {
    listen 80;
    root /usr/share/nginx/html;
    index index.html;

    # React Router — serve index.html for all routes
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Long-cache for hashed assets
    location /assets {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Proxy API calls to backend
    location /api/ {
        proxy_pass http://backend:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    gzip on;
    gzip_types text/plain text/css application/javascript application/json;
}
```

### Docker Commands

```bash
# Build images and start all services
docker compose up --build -d

# View live logs (all services)
docker compose logs -f

# View logs for a single service
docker compose logs -f frontend

# Stop all services (data is preserved)
docker compose down

# Stop and delete all volumes  ⚠️  DELETES ALL DATA
docker compose down -v

# Restart a single service
docker compose restart frontend

# Open a shell inside a container
docker compose exec backend sh
docker compose exec postgres psql -U postgres -d careerguide
```

---

## ☁️ Production Deployment

### Option A — Vercel (Recommended for Frontend)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy to production
vercel --prod

# Set environment variables
vercel env add VITE_API_URL production
```

Add `vercel.json` for client-side routing:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

### Option B — Netlify

```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

Add `public/_redirects`:

```
/*  /index.html  200
```

### Option C — AWS S3 + CloudFront

```bash
npm run build
aws s3 sync dist/ s3://your-bucket-name --delete
aws cloudfront create-invalidation \
  --distribution-id YOUR_DISTRIBUTION_ID \
  --paths "/*"
```

### Option D — VPS with Nginx

```bash
# Build locally
npm run build

# Copy to server
scp -r dist/* user@your-server-ip:/var/www/careerguide/

# On server: configure Nginx (use nginx.conf above), then reload
sudo nginx -t && sudo systemctl reload nginx
```

---

## 🤖 AI Recommendation Algorithm

The career match engine uses a **multi-factor weighted scoring formula**:

**Formula:**

```
match_score = (w1 × s1 + w2 × s2 + ... + wn × sn) × 100

Where:  si ∈ [0.0, 1.0]  for each factor
        Σ wi = 1.0
```

### Factor Weights

| Factor                  | Weight  | Description                           |
|-------------------------|---------|---------------------------------------|
| Psychometric Assessment | **25%** | Personality profile (MBTI alignment)  |
| Aptitude Score          | **20%** | Logical, numerical, verbal reasoning  |
| Academic Performance    | **20%** | Subject marks vs career prerequisites |
| Interest Inventory      | **15%** | Holland RIASEC code alignment         |
| Location Preference     | **10%** | Job availability in preferred city    |
| Budget Alignment        | **5%**  | Course fee vs family budget           |
| Market Demand           | **5%**  | Real-time job market trend score      |

### Code (src/services/aiService.js)

```javascript
export function calculateCareerMatch(career, studentProfile) {
  const {
    psychometricScore = 50,
    aptitudeScore     = 50,
    academicScore     = 50,
    interestScore     = 50,
    locationScore     = 50,
    budgetScore       = 50,
    marketScore       = 50,
  } = studentProfile

  const weighted =
    (psychometricScore / 100) * 0.25 +
    (aptitudeScore     / 100) * 0.20 +
    (academicScore     / 100) * 0.20 +
    (interestScore     / 100) * 0.15 +
    (locationScore     / 100) * 0.10 +
    (budgetScore       / 100) * 0.05 +
    (marketScore       / 100) * 0.05

  return Math.round(weighted * 100)
}
```

---

## 📡 API Reference

Base URL: `http://localhost:8000/api/v1`  
Auth header: `Authorization: Bearer <jwt_token>`

### Auth

| Method | Endpoint                | Description                             |
|--------|-------------------------|-----------------------------------------|
| `POST` | `/auth/login`           | Login (returns access + refresh tokens) |
| `POST` | `/auth/register`        | Create new account                      |
| `POST` | `/auth/forgot-password` | Send password reset email               |
| `POST` | `/auth/reset-password`  | Reset password via token                |
| `POST` | `/auth/refresh`         | Rotate JWT token                        |
| `GET`  | `/auth/profile`         | Get current user profile                |
| `PUT`  | `/auth/profile`         | Update profile                          |

### Academic Data

| Method | Endpoint          | Description                    |
|--------|-------------------|--------------------------------|
| `GET`  | `/careers`        | List careers (filterable)      |
| `GET`  | `/careers/:id`    | Career details + skill map     |
| `GET`  | `/streams`        | Academic streams list          |
| `GET`  | `/degrees`        | UG degree programmes           |
| `GET`  | `/pg-programs`    | Post-graduate programmes       |
| `GET`  | `/entrance-exams` | Upcoming exam schedule         |
| `GET`  | `/institutions`   | College / university directory |

### Assessment

| Method | Endpoint                       | Description                   |
|--------|--------------------------------|-------------------------------|
| `GET`  | `/assessments`                 | Available test types          |
| `POST` | `/assessments/start`           | Begin a test session          |
| `POST` | `/assessments/submit`          | Submit answers and score      |
| `GET`  | `/assessments/results/:id`     | Get results + recommendations |
| `GET`  | `/assessments/results/:id/pdf` | Download PDF report           |

### AI Services

| Method | Endpoint                | Description             |
|--------|-------------------------|-------------------------|
| `POST` | `/ai/recommend-careers` | AI career match list    |
| `POST` | `/ai/recommend-stream`  | Stream recommendation   |
| `POST` | `/ai/skill-gap`         | Skill gap analysis      |
| `POST` | `/ai/chat`              | AI advisor conversation |
| `POST` | `/ai/generate-roadmap`  | Personalized roadmap    |

### Counseling

| Method | Endpoint              | Description              |
|--------|-----------------------|--------------------------|
| `GET`  | `/sessions`           | Sessions (role-filtered) |
| `POST` | `/sessions`           | Schedule session         |
| `PUT`  | `/sessions/:id`       | Update / cancel session  |
| `POST` | `/sessions/:id/notes` | Add session notes        |

### Jobs & Internships

| Method | Endpoint                 | Description                 |
|--------|--------------------------|-----------------------------|
| `GET`  | `/jobs`                  | Active listings             |
| `POST` | `/jobs`                  | Post a job (employer)       |
| `POST` | `/jobs/:id/apply`        | Apply (student)             |
| `GET`  | `/jobs/:id/applications` | View applicants (employer)  |
| `GET`  | `/internships`           | Internship programmes       |
| `POST` | `/internships`           | Create programme (employer) |

---

## 🗄 Database Schema

Full schema at [`database/schema.sql`](database/schema.sql) — 30 PostgreSQL tables.

### Setup

```bash
# Create database
psql -U postgres -c "CREATE DATABASE careerguide;"

# Apply schema + seed data
psql -U postgres -d careerguide -f database/schema.sql

# Verify tables
psql -U postgres -d careerguide -c "\dt"
```

### Tables Overview

```
roles                     User role definitions and permissions
users                     All 6 role types (UUID PK, soft delete)
student_profiles          Academic + personal data
parent_profiles           Guardian information
parent_student_links      Parent ↔ student relationship
counselor_profiles        Specializations + ratings
employer_profiles         Company information
streams                   11th/12th academic streams (10 seeded)
subjects                  Individual subjects
stream_subject_mapping    Stream ↔ subject join table
degrees                   UG degree programs (28 seeded)
specializations           Degree specialization options
degree_stream_eligibility Streams → eligible degrees
postgraduate_programs     Master's programs (13 seeded)
phd_programs              Doctoral programs (6 seeded)
careers                   Career definitions + AI scoring weights
career_degree_mapping     Career ↔ qualifying degrees
entrance_exams            JEE / NEET / CAT / CLAT etc. (12 seeded)
institutions              Colleges and universities
psychometric_tests        Test templates + question bank (JSONB)
test_results              Student assessment results + scores
skill_tags                Skill library
career_skill_mapping      Career ↔ required skills with weights
student_skill_progress    Per-student skill tracking
roadmap_paths             Personalized journey roadmaps (ReactFlow JSON)
counselor_sessions        Scheduled counseling sessions
job_listings              Job / internship postings
job_applications          Student applications + AI match %
saved_items               Bookmarked careers / colleges / jobs
notifications             In-app notification queue
audit_log                 Full platform audit trail
```

---

## 🗺 MVP Phases

### Phase 1 — Core Platform ✅ (Frontend Complete)

- [x] Authentication (6 roles, JWT + RBAC)
- [x] Student portal: assessment, roadmap, career/college explorer, AI advisor, skill tracker
- [x] Parent portal: child progress, session history
- [x] Counselor portal: student pipeline, sessions, PDF reports
- [x] Admin portal: user management, content CMS, analytics, platform settings
- [x] Employer portal: job listings, internship programs
- [x] Responsive — Web, Tablet, Mobile
- [x] Dark/light theme + 7-language i18n (EN, HI, TA, TE, MR, BN, AR + RTL)
- [x] PostgreSQL schema (30 tables)

### Phase 2 — Backend & AI Integration 🚧

- [ ] REST API backend (Node.js / FastAPI)
- [ ] Live AI career matching (ML model)
- [ ] GPT-powered AI advisor
- [ ] Email notifications (SendGrid)
- [ ] PDF report generation
- [ ] Real-time session chat (WebSocket)
- [ ] Video sessions (Jitsi / Daily.co)

### Phase 3 — Scale & Monetization 📋

- [ ] Subscription billing (Razorpay / Stripe)
- [ ] React Native mobile apps (iOS + Android)
- [ ] School / institute admin dashboards
- [ ] Government exam integration (NIOS, State boards)
- [ ] Internship marketplace with direct hiring pipeline
- [ ] Alumni network + mentorship matching
- [ ] Vernacular career content (10 languages)

---

## 🔐 Role Access Matrix

| Feature | Student | Parent | Counselor | Employer | Admin |
|---|:---:|:---:|:---:|:---:|:---:|
| Take Assessments | ✅ | — | — | — | — |
| View Roadmap | ✅ | 👁 | — | — | ✅ |
| Career Explorer | ✅ | ✅ | ✅ | — | ✅ |
| College Explorer | ✅ | ✅ | ✅ | — | ✅ |
| AI Advisor Chat | ✅ | — | — | — | — |
| Skill Tracker | ✅ | 👁 | 👁 | — | — |
| Child Progress | — | ✅ | — | — | — |
| Session Scheduling | 👁 | 👁 | ✅ | — | ✅ |
| Student Pipeline | — | — | ✅ | — | ✅ |
| Post Jobs | — | — | — | ✅ | — |
| View Applicants | — | — | — | ✅ | ✅ |
| User Management | — | — | — | — | ✅ |
| Platform Analytics | — | — | 👁 | 👁 | ✅ |
| Platform Settings | — | — | — | — | ✅ |

*👁 = read-only*

---

## 🎨 Design System

### Colors

| Token | Value | Usage |
|---|---|---|
| `primary-600` | `#4f46e5` | Buttons, links, focus rings |
| `secondary-500` | `#10b981` | Success states, positive metrics |
| `accent-500` | `#f59e0b` | Warnings, exam countdowns, highlights |
| `purple-600` | `#9333ea` | PG/PhD tracks, premium badge |
| `slate-800` | `#1e293b` | Primary text |

### Typography

| Font | Usage |
|---|---|
| Inter | Body text, UI labels |
| Lexend | Headings, display text |
| JetBrains Mono | Scores, IDs, code |

### Responsive Breakpoints

| Name | Min Width | Target |
|---|---|---|
| `sm` | 640px | Large phones |
| `tablet` | 820px | iPad / Tablet |
| `md` | 768px | Small laptops |
| `lg` | 1024px | Laptops |
| `xl` | 1280px | Desktops |
| `2xl` | 1536px | Wide screens |

---

## 🔧 All Dev Scripts

```bash
npm install          # Install all dependencies
npm run dev          # Dev server  →  http://localhost:3000
npm run build        # Production build  →  ./dist
npm run preview      # Preview build  →  http://localhost:4173
npm test             # Run test suite
npm run lint         # ESLint check
npm run format       # Prettier format
```

---

## 🤝 Contributing

1. Fork the repository
2. Create your branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'feat: add amazing feature'`
4. Push: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Code Guidelines

- Functional components + Hooks only (no class components)
- Tailwind utility classes (no inline `style` props)
- Use `cn()` helper for conditional class names
- Import from barrel exports: `import { StatCard } from '@components/common'`
- Add JSDoc comments for all exported utility functions

---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

---

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/your-org/career-guidance-ui/issues)
- **Email**: support@careerguide.in

---

<p align="center">Made with ❤️ for students across India 🇮🇳</p>
