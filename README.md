# FinCoach AI

An AI-powered personal finance management platform built with React, Vite, Node.js, Express, and MongoDB — designed specifically for Indian students, young adults, and beginners.

---

## 1. Project Overview

**FinCoach AI** helps students, young professionals, and families build healthy financial habits without overwhelming banking jargon. It brings together expense tracking, multi-source income management, smart 50/30/20 and weekly/monthly budgeting, savings goals, visual financial analytics, a 100-point Financial Health Score, OCR receipt scanning, conversational AI coaching, gamified challenges, and a consent-based parent monitoring portal.

---

## 2. Features

- **Public Marketing Site**: Landing page, Features, How It Works, About, Contact, Privacy Policy, and Terms & Conditions.
- **Authentication & Onboarding**: JWT authentication, SHA-256 password reset flow, and a 7-step onboarding wizard that seeds initial income and budget allocations.
- **Dashboard Overview**: KPI cards (Total Balance, Monthly Income, Monthly Expenses, Total Savings), Income vs. Expenses bar chart, Spending Breakdown donut chart, Budget Status, Recent Transactions, and AI Insights.
- **Expense Tracker**: Full CRUD operations, search, category & date filters, payment method tracking (UPI, Cash, Card, Net Banking), and CSV export.
- **Income Management**: Multi-source income tracking (pocket money, stipend, freelance, part-time).
- **Smart Budget Planner**: Weekly and monthly allocations across Food, Medicines, Travel, Study, Emergency, and Saving & Investment with 50%/80%/100% threshold alerts and 50/30/20 presets.
- **Financial Analytics & Health Score**: 6-month cashflow trends, weekly spending pace, category breakdown, savings trajectory, and a 5-pillar 100-point Financial Health Score.
- **AI Finance Coach**: Context-aware conversational assistant with suggested prompts and student-focused financial tips.
- **Bill & Receipt Scanner**: Drag-and-drop image/PDF receipt uploader with automated extraction and 1-click expense logging.
- **Investment Portfolio**: Track Mutual Funds, Stocks, ETFs, Gold, and SIPs with asset allocation charts.
- **Financial & Savings Goals**: Milestone targets, contribution deposits, progress bars, and goal completion tracking.
- **Learning Center, Challenges & What-If Simulator**: Bite-sized financial lessons, daily/weekly/monthly XP missions, and compound interest projections.
- **Parent Monitoring Portal & Profile**: Consent-based student pairing codes, academic/personal profile management, dark mode, and notification preferences.

---

## 3. Technology Stack

### Frontend
- **Framework**: React 19 + Vite 8
- **Styling**: Tailwind CSS v4 (centralized design system with Inter typography & dark mode)
- **State Management**: Redux Toolkit (`authSlice`, `uiSlice`)
- **Routing**: React Router DOM v7
- **Data Visualization**: Recharts
- **Icons**: Lucide React
- **HTTP Client**: Axios

### Backend
- **Runtime**: Node.js (ES Modules `"type": "module"`)
- **Framework**: Express 5
- **Database**: MongoDB with Mongoose 9
- **Authentication & Security**: JSON Web Tokens (`jsonwebtoken`), `bcryptjs`, `express-rate-limit`, `cors`
- **File Uploads**: `multer` (in-memory storage, 10MB limit)

---

## 4. Project Architecture

FinCoach AI follows a decoupled client-server architecture:
- **Frontend SPA (`Frontend/`)**: Built with Vite and served on `http://localhost:5173`. All `/api/*` requests are proxied to the Express backend (`http://localhost:5001`) via `vite.config.js`. Global authentication and UI preferences (dark mode, sidebar state, toasts) are managed via Redux Toolkit.
- **Backend REST API (`Backend/`)**: Stateless Express server organized into `config/`, `models/`, `controllers/`, `routes/`, `middleware/`, and `utils/`. Protected routes validate JWT Bearer tokens via `authMiddleware` and enforce role checks via `roleMiddleware`.

---

## 5. Folder Structure

```text
FinCoach AI/
├── Backend/
│   ├── src/
│   │   ├── config/          # Database connection (db.js)
│   │   ├── controllers/     # Route handlers (auth, user, expense, income, budget, savings, analytics, ai)
│   │   ├── middleware/      # Auth, role, and error handling middleware
│   │   ├── models/          # Mongoose schemas (User, Expense, Income, Budget, SavingsGoal, Notification, Challenge)
│   │   ├── routes/          # Express API route definitions
│   │   ├── utils/           # Helpers (HttpError, asyncHandler, generateToken, publicUser)
│   │   └── server.js        # Express application entry point
│   ├── .env.example         # Environment variable template
│   ├── .gitignore
│   ├── package.json
│   └── package-lock.json
├── Frontend/
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── components/      # Reusable UI, layout, and dashboard modal components
│   │   ├── hooks/           # Custom React hooks (useToast)
│   │   ├── pages/           # Public, Auth, and Dashboard pages
│   │   ├── services/        # Axios API client and interceptors
│   │   ├── store/           # Redux Toolkit store and slices
│   │   ├── utils/           # Formatters and constants
│   │   ├── App.jsx          # Route definitions
│   │   ├── index.css        # Centralized Tailwind v4 theme & design tokens
│   │   └── main.jsx         # React entry point
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

---

## 6. Prerequisites

- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **MongoDB**: MongoDB Atlas cluster or local MongoDB instance

---

## 7. Installation & Local Development Instructions

> **Important:** Configure `Backend/.env` using `Backend/.env.example` before starting the backend server. Never commit `Backend/.env` or actual database credentials to version control.

### Backend Setup

```bash
cd Backend
npm install
```

Create `Backend/.env` based on `Backend/.env.example`, then start the development server:

```bash
npm run dev
```

*(Uses `nodemon src/server.js`; or run `npm start` for `node src/server.js`.)*

### Frontend Setup

```bash
cd Frontend
npm install
npm run dev
```

The frontend will start on [http://localhost:5173/](http://localhost:5173/) and proxy `/api` requests to `http://localhost:5001`.

---

## 8. Environment Variables

Configure the following variables inside `Backend/.env` (see `Backend/.env.example`):

| Variable | Description | Example Value |
|---|---|---|
| `PORT` | Port for the Express API server | `5001` |
| `MONGODB_URI` | MongoDB connection string | `your_mongodb_connection_string` |
| `JWT_SECRET` | Secret key for signing JWT tokens | `your_random_secret` |
| `CLIENT_URL` | Allowed CORS origin for the frontend | `http://localhost:5173` |
| `NODE_ENV` | Application environment | `development` |

---

## 9. API Documentation

Base URL: `/api`

| Module | Endpoints | Auth Required |
|---|---|---|
| **Health** | `GET /api/health` | No |
| **Auth** | `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/forgot-password`, `POST /api/auth/reset-password`, `GET /api/auth/me` | `GET /me` only |
| **Users** | `GET /api/users/profile`, `PUT /api/users/profile`, `PUT /api/users/onboarding` | Yes |
| **Expenses** | `GET /api/expenses`, `POST /api/expenses`, `PUT /api/expenses/:id`, `DELETE /api/expenses/:id` | Yes |
| **Income** | `GET /api/income`, `POST /api/income`, `PUT /api/income/:id`, `DELETE /api/income/:id` | Yes |
| **Budget** | `GET /api/budget`, `PUT /api/budget` | Yes |
| **Savings** | `GET /api/savings`, `POST /api/savings`, `POST /api/savings/:id/contribute`, `DELETE /api/savings/:id` | Yes |
| **Analytics** | `GET /api/analytics/overview`, `GET /api/analytics/health-score` | Yes |
| **AI Coach** | `POST /api/ai/chat`, `POST /api/ai/scan` | Yes |

---

## 10. Future Improvements

- Live LLM integration for the AI Finance Coach with streaming responses.
- Real-time market price feeds (NSE/BSE/AMFI) for Investment Portfolio tracking.
- Automated bank/UPI SMS or Account Aggregator statement parsing.
- Persistent backend storage for Learning Center progress, Challenges, and Parent-Student linking.
- Automated unit and end-to-end test suites.

---

## 11. Deployment Information

- **Frontend**: Build static assets with `cd Frontend && npm run build` (outputs to `Frontend/dist/`). Deployable to Vercel, Netlify, or Cloudflare Pages (configure `/api` proxy or `VITE_API_URL` as needed).
- **Backend**: Deployable to Render, Railway, or AWS EC2/ECS with `npm start` (`node src/server.js`). Set all environment variables from `Backend/.env.example` in your hosting provider's dashboard.
