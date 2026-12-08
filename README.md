# 📚 Library Management System

A full-stack library catalog, borrowing, and space booking platform built to support **UN Sustainable Development Goal 4: Quality Education**. The system ensures equitable access to knowledge by providing a seamless digital catalog, borrowing workflow, and community learning space reservations.

## 🚀 Live Deployed URLs
- **Frontend Application:** [https://library-management-system-psi-ochre.vercel.app/](https://library-management-system-psi-ochre.vercel.app/)
- **Backend API:** [https://library-management-system-production-81de165c.up.railway.app](https://library-management-system-production-81de165c.up.railway.app)

## ✨ Features

### Core Features
- **Catalog Browsing:** Search by title/author, filter by genre, and paginate through the collection.
- **Authentication:** Secure JWT-based login and registration with role-based access (Patron vs. Librarian).
- **Reading List:** Persisted locally via Context API and `localStorage`, allowing users to save books for later.
- **Borrow Tracking:** Patrons can request books. Librarians can approve requests, mark them as borrowed, and process returns with automatic fine calculation for late returns.
- **Space Booking:** Patrons can reserve study rooms. The backend runs a strict overlap conflict check to prevent double-booking.
- **Admin Dashboard:** Librarian-only routes to manage books, borrow requests, and view space bookings.

### Advanced Feature (SDG 4 Alignment)
- **Book Reviews & Star Ratings:** Patrons can leave a 1–5 star rating and a written review on any book. The catalog visually displays the average rating, helping users discover quality educational resources.

## 🛠 Tech Stack
- **Frontend:** React 18, Vite, Vanilla CSS, React Router v6, Axios
- **Backend:** NestJS 11, Prisma ORM, Passport (JWT)
- **Database:** PostgreSQL (hosted on Railway)
- **Testing:** Jest (Unit)

## 💻 Local Setup

### Prerequisites
- Node.js (v20+)
- PostgreSQL (or a hosted Railway/Supabase database)

### 1. Backend (`/api`)
1. `cd api`
2. `npm install`
3. Create a `.env` file based on `.env.example` and add your `DATABASE_URL` and a strong `JWT_SECRET`.
4. Push the database schema: `npx prisma db push`
5. Seed the database (creates genres, books, spaces, and default users): `npx prisma db seed`
6. Start the server: `npm run start:dev` (Runs on `http://localhost:3000`)

### 2. Frontend (`/client`)
1. Open a new terminal and `cd client`
2. `npm install`
3. Create a `.env` file based on `.env.example` and set `VITE_API_URL=http://localhost:3000`
4. Start the dev server: `npm run dev` (Runs on `http://localhost:5173`)

### 🔐 Default Test Accounts (from Seed)
- **Librarian:** `librarian@library.test` / `password123`
- **Patron:** `patron@library.test` / `password123`

## 📸 Screenshots


**Home Dashboard**
![Home Dashboard](https://library-management-system-psi-ochre.vercel.app/)

**Catalog & Search**
![Catalog](https://library-management-system-psi-ochre.vercel.app/catalog)

**Book Detail & Reviews (Advanced Feature)**
![Book Detail](https://library-management-system-psi-ochre.vercel.app/)

**Space Booking**
![Space Booking](https://library-management-system-psi-ochre.vercel.app/bookings)

## 🧪 Testing
To run the backend unit tests (e.g., the fine calculator):
```bash
cd api
npm run test