# Smart Multi-Hazard System

Layered emergency-management platform:

`React dashboard → Node/Express API → MongoDB and Python ML API`

## Current milestone

The initial React-to-Node vertical slice is ready:

- `GET /api/health` is served by Express on port 5000.
- The React dashboard on port 5173 calls that endpoint and displays its status.
- MongoDB connection configuration and seed data are included, awaiting a local MongoDB Server.

## Run locally

1. Copy `backend/.env.example` to `backend/.env` and provide MongoDB connection details. Set `JWT_SECRET` to a unique random value of at least 32 characters; the API deliberately refuses placeholder values.
2. Install dependencies with `npm install` inside both `backend` and `frontend`.
3. Start the API: `npm run dev` in `backend`.
4. Start the dashboard: `npm run dev` in `frontend`.

Run `database/seed.js` to seed the MongoDB database with initial data before starting the API. The API verifies its database connection before it begins accepting requests. Keep `.env` private and rotate any credentials that were previously committed or shared.