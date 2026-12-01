# Contributing to FinCoach AI

Thank you for your interest in contributing to **FinCoach AI**!

## Development Workflow

1. **Fork & Clone** the repository.
2. **Create a Feature Branch** from `fullstack-main` (or `main`):
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Configure Local Environment**:
   - Copy `Backend/.env.example` to `Backend/.env` and fill in your local MongoDB URI and JWT secret.
   - Never commit `.env` files, credentials, or API keys.
4. **Install Dependencies & Run Locally**:
   - Backend: `cd Backend && npm install && npm run dev`
   - Frontend: `cd Frontend && npm install && npm run dev`
5. **Verify Before Committing**:
   - Ensure `cd Frontend && npm run build` passes with zero errors.
   - Ensure `cd Backend && node -c src/server.js` (and all controllers/routes) passes with zero syntax errors.
6. **Commit & Push**:
   ```bash
   git add .
   git commit -m "feat: concise description of your change"
   git push origin feature/your-feature-name
   ```

## Code Standards

- **Frontend**: React 19, Vite, Tailwind CSS v4, Lucide React icons, tabular numerals (`tabular-nums`) for financial amounts.
- **Backend**: Node.js ES Modules (`"type": "module"`), Express 5, Mongoose 9, structured MVC (`models/`, `controllers/`, `routes/`, `middleware/`, `utils/`).
- **Security**: Never expose secrets, tokens, or database credentials in commits.
