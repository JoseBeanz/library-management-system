***

### 📄 `CONTRIBUTIONS.md`

```markdown
# Individual Contributions

Because this was a solo capstone project, I was responsible for the entire lifecycle of the application, from database design to production deployment.

**Solo Developer (Full Stack)**

- **Database & Backend Architecture:**
  - Designed the PostgreSQL schema using Prisma, including Enums (`Role`, `BorrowStatus`, `BookingStatus`) to enforce data integrity.
  - Built the NestJS REST API, implementing full CRUD for Books and Genres.
  - Implemented JWT Authentication using Passport and bcrypt for password hashing.
  - Created custom `RolesGuard` and `@Roles()` decorators to restrict admin endpoints.
  - Engineered the backend logic for space bookings, including a complex query to prevent overlapping time-slot conflicts.
  - Built the server-side fine calculation logic for overdue books.
- **Frontend Development:**
  - Scaffolded a React SPA using Vite and styled it with Tailwind CSS.
  - Implemented React Router for seamless navigation (Home, Book Detail, Auth, Admin).
  - Used the Context API and `useReducer` to build a persistent Reading List feature.
  - Built a debounced search bar to optimize API requests.
- **Advanced Feature:**
  - Designed and implemented the **Book Review & Rating system** end-to-end, including the Prisma schema relations, NestJS controllers, and the interactive React star-rating UI.
- **Testing & Deployment:**
  - Wrote unit tests using Jest for the fine calculator pure function.
  - Wrote E2E tests using Supertest to verify catalog fetching and role-based access control.
  - Deployed the database to Supabase, the backend to Render, and the frontend to Vercel.
```
