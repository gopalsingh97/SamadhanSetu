# SamadhanSetu — setup guide

This package contains the React/Vite frontend and Express/MongoDB backend. The frontend now uses the backend for registration, login, and citizen-owned reports.

## Requirements
- Node.js 20.19+ or 22.12+ (Vite 8 requirement)
- MongoDB Atlas database or a local MongoDB server

## 1. Configure backend
1. Open a terminal in `Backend`.
2. Copy `.env.example` to `.env`.
3. Set `MONGODB_URI` to your MongoDB connection string.
4. Set `JWT_SECRET` to a long random secret (at least 32 characters). Do not share or commit `.env`.
5. Install and start:
   ```bash
   npm install
   npm run dev
   ```
6. Check `http://localhost:5000/api/health`. It should report a healthy API and connected database.

## 2. Configure frontend
1. Open another terminal in `frontend`.
2. Copy `.env.example` to `.env`. The default API URL is `http://localhost:5000`.
3. Install and start:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL printed by Vite (normally `http://localhost:5173`).

## 3. Test the main flow
1. Create a citizen account from Sign Up.
2. You should land on the citizen dashboard.
3. Submit a report.
4. Open My Reports and Report Details.
5. Log out, then log back in to confirm the report remains in MongoDB.

## Important notes / remaining production work
- Reports are private to the signed-in citizen. The backend enforces ownership on report reads.
- Image upload is not implemented yet; the form explains this and submits text details only.
- Status updates, administrator/moderator screens, email verification, password reset, rate limiting, and production deployment are not included in this MVP.
- Use HTTPS and a secure secret in production. Configure `CLIENT_URL` to your deployed frontend origin.
- The original backend `.env` file has intentionally not been included in this deliverable. Create your own from `.env.example`.
