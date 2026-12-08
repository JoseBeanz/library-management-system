
---

### 📄 `DEPLOYMENT.md`
*(Create this file in the root of your repository)*

```markdown
# Deployment Guide

This document outlines the steps taken to deploy the Library Management System to production and resolves the issues encountered along the way.

## Architecture Overview
- **Frontend:** Vercel (React + Vite)
- **Backend:** Railway (NestJS)
- **Database:** Railway (Managed PostgreSQL)

## 1. Backend & Database (Railway)
We chose Railway to host both the NestJS API and the PostgreSQL database to leverage their private internal networking, avoiding complex connection string issues.

### Steps Taken:
1. Created a new project on Railway and provisioned a PostgreSQL database.
2. Added the GitHub repository as a service.
3. Configured the service settings:
   - **Root Directory:** `/api`
   - **Build Command:** `npm install && npx prisma generate && npm run build`
   - **Start Command:** `npm run start:prod`
4. Added Environment Variables:
   - `DATABASE_URL` (Referenced automatically from the Railway Postgres service)
   - `JWT_SECRET` (Generated a secure random string)

### Issues Resolved:
1. **Prisma Version Conflicts:** The project initially had mixed `@nestjs/*` versions and Prisma 7 RC issues. We resolved this by aligning all NestJS packages to v11 and pinning Prisma to `v5.22.0` (removing the need for `prisma.config.ts`).
2. **Pre-Deploy Schema Push:** To avoid local IPv6/P1001 connection errors, we added a Pre-Deploy Command in Railway:
   `npx prisma db push --schema=prisma/schema.prisma && npx prisma db seed --schema=prisma/schema.prisma`
   This runs the migration and seeding inside Railway's internal network before the app starts.
3. **Seed File Errors:** We updated `seed.ts` to hash passwords using `bcrypt` before insertion, and ensured all seed loops were wrapped inside the `main()` function.

## 2. Frontend (Vercel)
Vercel was used for the React frontend due to its seamless Vite integration and automatic CI/CD.

### Steps Taken:
1. Imported the GitHub repository into Vercel.
2. Configured the project:
   - **Framework Preset:** Vite
   - **Root Directory:** `client`
3. Added Environment Variable:
   - `VITE_API_URL` = `https://library-management-system-production-81de165c.up.railway.app`

### Issues Resolved:
1. **CORS Policy:** Updated the NestJS `main.ts` to ensure `app.enableCors()` was called before listening, allowing the Vercel domain to communicate with the Railway API.
2. **404 on Page Refresh:** Created a `vercel.json` file in the `client` folder to rewrite all incoming requests to `index.html`, allowing React Router to handle deep links like `/books/1`.