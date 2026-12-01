# 💰 FinCoach AI
### Smarter Money. Brighter Future.

**FinCoach AI** is an AI-powered personal finance management platform designed to help users manage their money, track expenses, plan budgets, monitor investments, and make smarter financial decisions.

The platform combines modern web technologies with intelligent financial insights to simplify personal finance management through a single dashboard.

---

## 🚀 Project Overview

Managing personal finances can be challenging without proper planning and tracking.

FinCoach AI aims to solve this problem by providing an integrated platform where users can:

- Track income and daily expenses.
- Create and manage monthly budgets.
- Monitor spending habits.
- Analyze financial performance.
- Set savings and financial goals.
- Track investments.
- Receive personalized financial insights through an AI Finance Coach.

Our goal is to make financial management simpler, smarter, and more accessible.

---

## ✨ Key Features

### 1. 📊 Financial Dashboard
- View total balance.
- Monitor monthly income and expenses.
- Track savings.
- View recent transactions.
- Get a summary of financial activities.

### 2. 💳 Expense Tracker
- Add and manage daily expenses.
- Organize expenses by category.
- View expense history.
- Monitor total spending.
- Delete unwanted transactions.

### 3. 💰 Budget Planner
- Set monthly income.
- Allocate money across different categories.
- Manage weekly budgets.
- Monitor remaining balances.
- Calculate savings and expense percentages.

### 4. 📈 Financial Analytics
- Income vs. expense analysis.
- Weekly spending trends.
- Category-wise expense breakdown.
- Savings growth visualization.
- Budget utilization analysis.

### 5. 🤖 AI Finance Coach
- Personalized financial insights.
- Spending habit analysis.
- Smart money management suggestions.
- Interactive financial assistance.

### 6. 🎯 Financial Goals
- Create savings goals.
- Set target amounts.
- Track savings progress.
- Monitor goal completion.

### 7. 📉 Investment Tracking
- Track investment amounts.
- Organize investment categories.
- Monitor portfolio allocation.
- Maintain investment records.

### 8. 👤 User Profile
- Manage personal information.
- Update profile details.
- Manage account settings.

---

## 🛠️ Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- React Router DOM
- Context API
- Recharts
- Lucide React

### Backend
- Node.js
- Express.js
- JavaScript
- REST API
- JWT Authentication
- bcryptjs

### Database
- MongoDB Atlas
- Mongoose

### Development Tools
- Visual Studio Code
- Git
- GitHub
- Postman
- MongoDB Atlas
- Antigravity

---

## 📁 Project Structure

```text
FinCoach AI/
│
├── Frontend/
│   │
│   ├── public/
│   │
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── Backend/
│   │
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── server.js
│   │
│   ├── .env
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── package-lock.json
│
├── .gitignore
└── README.md
```

*Note: The structure above describes the intended organization. Some backend directories may be added as development progresses.*

---

## ⚙️ Installation and Setup

Follow these instructions to run FinCoach AI locally.

### Prerequisites

Install the following:

- Node.js
- npm
- MongoDB Atlas account
- Git
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate into the project:

```bash
cd FinCoach-AI
```

### Step 2: Setup the Frontend

Navigate to the Frontend directory:

```bash
cd Frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Frontend will normally run at:

```text
http://localhost:5173/
```

### Step 3: Setup the Backend

Open another terminal and navigate to the Backend directory:

```bash
cd Backend
```

Install dependencies:

```bash
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file inside the Backend directory.

Use `.env.example` as a reference.

Example configuration:

```env
PORT=5001

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_secure_random_secret

CLIENT_URL=http://localhost:5173

NODE_ENV=development
```

**Important:** Replace the placeholder values with your own configuration.

Never upload your actual `.env` file, database password, or JWT secret to GitHub.

### Step 5: Start the Backend

Run:

```bash
npm run dev
```

The backend will normally run at:

```text
http://localhost:5001
```

Health check endpoint:

```text
http://localhost:5001/api/health
```

### Step 6: Run the Complete Application

Keep both development servers running:

| Application | Local URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:5001 |
| Backend Health | http://localhost:5001/api/health |

---

## 🔌 API Endpoints

The following are the core backend endpoints currently established for the application.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend status |
| GET | `/api/income` | Retrieve income |
| PUT | `/api/income` | Update income |
| GET | `/api/budget` | Retrieve budget |
| PUT | `/api/budget` | Update budget |
| POST | `/api/expenses` | Create an expense |
| GET | `/api/expenses` | Retrieve expenses |
| GET | `/api/expenses/:id` | Retrieve one expense |
| PUT | `/api/expenses/:id` | Update an expense |
| DELETE | `/api/expenses/:id` | Delete an expense |

Additional API modules, including authentication, dashboard, analytics, financial goals, and investments, can be documented here as they are implemented.

---

## 🔐 Security

FinCoach AI follows security-conscious development practices.

- Environment variables for sensitive configuration.
- JWT-based authentication.
- Password hashing using bcryptjs.
- Protected API routes where authentication is required.
- MongoDB database integration.
- Input validation and error handling.

Never commit passwords, database credentials, API keys, or authentication secrets.

---

## 📱 Responsive Design

FinCoach AI is designed to support:

- Desktop computers.
- Laptops.
- Tablets.
- Mobile devices.

The interface aims to provide a consistent financial management experience across screen sizes.

---

## 🗺️ Development Roadmap

Our development is organized into the following phases.

| Phase | Development Area | Status |
|---|---|---|
| Phase 1 | Backend Foundation | Completed |
| Phase 2 | Authentication and Core APIs | In Progress |
| Phase 3 | Dashboard, Analytics, Goals and Investments APIs | Planned |
| Phase 4 | AI Finance Coach and AI Insights | Planned |
| Phase 5 | Security, Testing and Validation | Planned |
| Phase 6 | Frontend-Backend Integration | Planned |
| Phase 7 | Deployment and Production Optimization | Planned |

*Update these statuses as each phase is tested and completed.*

---

## 🔮 Future Improvements

- Advanced AI-powered financial recommendations.
- Automated expense categorization.
- Bill scanning and receipt processing.
- Interactive financial reports.
- Investment portfolio insights.
- Personalized savings recommendations.
- Financial education and learning resources.
- Cloud deployment and production monitoring.

---

## 👨‍💻 Development

FinCoach AI is being developed as a full-stack web application with a modular architecture.

The frontend and backend are maintained separately to support easier development, testing, maintenance, and deployment.

---

## 🤝 Contributions

Contributions, suggestions, and feedback are welcome.

If you would like to contribute:

1. Fork the repository.
2. Create a new feature branch.
3. Make your changes.
4. Commit your changes.
5. Submit a pull request.

---

## 📄 License

This project currently does not specify an open-source license.

A license can be added when the project is ready for public distribution.

---

## ⭐ Support

If you find this project interesting, consider giving the repository a star on GitHub.

Your support and feedback are appreciated!

---

<div align="center">

### 💰 FinCoach AI

**Smarter Money. Brighter Future.**

*Building better financial habits through technology and intelligence.*

</div>
