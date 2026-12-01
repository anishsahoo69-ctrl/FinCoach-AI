# FinCoach AI — API Documentation

**Base URL**: `http://localhost:5001/api` (proxied via `/api` on the Vite frontend)

All protected endpoints require an `Authorization: Bearer <JWT_TOKEN>` header.

---

## 1. Health Check

### `GET /api/health`
Check backend server status.
- **Auth**: Public
- **Response (`200 OK`)**:
```json
{
  "success": true,
  "message": "FinCoach AI Backend is running"
}
```

---

## 2. Authentication (`/api/auth`)

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `POST` | `/api/auth/register` | Register a new user account | Public |
| `POST` | `/api/auth/login` | Authenticate user and return JWT token | Public |
| `POST` | `/api/auth/forgot-password` | Generate SHA-256 password reset token | Public |
| `POST` | `/api/auth/reset-password` | Reset password with valid reset token | Public |
| `GET` | `/api/auth/me` | Fetch currently authenticated user | Required |

---

## 3. User Profile & Onboarding (`/api/users`)

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `GET` | `/api/users/profile` | Retrieve user profile details | Required |
| `PUT` | `/api/users/profile` | Update name, phone, college, course, year, role, currency, theme, or notification preferences | Required |
| `PUT` | `/api/users/onboarding` | Complete 7-step onboarding wizard and auto-seed initial income and budget | Required |

---

## 4. Expense Management (`/api/expenses`)

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `GET` | `/api/expenses` | List user expenses | Required |
| `POST` | `/api/expenses` | Create a new expense entry | Required |
| `PUT` | `/api/expenses/:id` | Update an existing expense | Required |
| `DELETE` | `/api/expenses/:id` | Delete an expense | Required |

---

## 5. Income Management (`/api/income`)

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `GET` | `/api/income` | List all income entries | Required |
| `POST` | `/api/income` | Add a new income source | Required |
| `PUT` | `/api/income/:id` | Update an income entry | Required |
| `DELETE` | `/api/income/:id` | Delete an income entry | Required |

---

## 6. Budget Planner (`/api/budget`)

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `GET` | `/api/budget` | Get monthly budget and category limits | Required |
| `PUT` | `/api/budget` | Create or update monthly budget and category allocations | Required |

---

## 7. Savings Goals (`/api/savings`)

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `GET` | `/api/savings` | List all user savings goals | Required |
| `POST` | `/api/savings` | Create a new savings goal | Required |
| `POST` | `/api/savings/:id/contribute` | Record a contribution deposit toward a goal | Required |
| `DELETE` | `/api/savings/:id` | Delete a savings goal | Required |

---

## 8. Analytics & Health Score (`/api/analytics`)

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `GET` | `/api/analytics/overview` | Returns 6-month trends, category breakdown, payment breakdown, and summary metrics | Required |
| `GET` | `/api/analytics/health-score` | Returns 5-pillar Financial Health Score out of 100 | Required |

---

## 9. AI Finance Coach & Receipt Scanner (`/api/ai`)

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `POST` | `/api/ai/chat` | Context-aware financial coaching chat response | Required |
| `POST` | `/api/ai/scan` | Multipart form upload (`receipt`) returning extracted merchant, amount, date, category, and confidence | Required |

---

## 10. Notifications (`/api/notifications`)

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `GET` | `/api/notifications` | Fetch latest user notifications and unread count | Required |
| `PUT` | `/api/notifications/read-all` | Mark all notifications as read | Required |
| `PUT` | `/api/notifications/:id/read` | Mark a specific notification as read | Required |

---

## 11. Challenges (`/api/challenges`)

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `GET` | `/api/challenges` | List user challenges (auto-seeds starter challenges on first load) | Required |
| `POST` | `/api/challenges` | Create a custom challenge | Required |
| `PUT` | `/api/challenges/:id/progress` | Increment challenge progress and mark completed when target met | Required |
| `DELETE` | `/api/challenges/:id` | Delete a challenge | Required |
