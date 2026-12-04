***

### 📄 `DEPLOYMENT.md`

````markdown
# Deployment Guide

This document outlines the steps taken to deploy the Library Management System to production and resolves the issues encountered along the way.

## 1. Database (Supabase)

- **Provider:** Supabase (PostgreSQL)
- **Steps:** Created a new project, retrieved the connection string from Project Settings > Database.
- **Configuration:** Updated the local `.env` to run `npx prisma migrate deploy` to push the schema to the production database.

## 2. Backend API (Render)

- **Provider:** Render Web Service
- **Root Directory:** `api/`
- **Build Command:** `npm install && npx prisma generate && npm run build`
- **Start Command:** `npm run start:prod`
- **Environment Variables Configured:**
  - `DATABASE_URL` (Supabase URL)
  - `JWT_SECRET` (Generated secure string)
  - `PORT` (Render sets this automatically, but NestJS is configured to fall back to it)

### Issues Resolved (Backend):

1. **Prisma Client not found:** The initial build failed because Render does not automatically generate the Prisma Client. _Fix:_ Added `npx prisma generate` to the build command.
2. **Database connection refused:** Render blocks IPv6 by default. _Fix:_ Used the Supabase connection pooler URL (IPv4 compatible) instead of the direct connection URL.

## 3. Frontend (Vercel)

- **Provider:** Vercel
- **Root Directory:** `client/`
- **Framework Preset:** Vite
- **Environment Variables Configured:**
  - `VITE_API_URL` (Points to the live Render backend URL)

### Issues Resolved (Frontend):

1. **CORS Policy Error:** The frontend could not talk to the backend. _Fix:_ Updated `api/src/main.ts` to ensure `app.enableCors()` was called before listening.
2. **404 on Page Refresh (Deep Linking):** Refreshing a route like `/books/1` resulted in a Vercel 404 error. _Fix:_ Added a `vercel.json` file in the `client/` directory to rewrite all requests to `index.html`:
   ```json
   {
     "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
   }
   ```
````
