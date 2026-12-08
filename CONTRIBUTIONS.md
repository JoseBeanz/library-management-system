# Individual Contributions

Since this was a solo capstone project, I was responsible for the entire lifecycle of the application, from database design to production deployment.

## Solo Developer (Full Stack)

### Database & Backend Architecture
- Designed the PostgreSQL schema using Prisma, including Enums (`Role`, `BorrowStatus`, `BookingStatus`) to enforce data integrity.
- Built the NestJS REST API, implementing full CRUD for Books and Genres.
- Implemented JWT Authentication using Passport and `bcrypt` for password hashing.
- Created custom `RolesGuard` and `@Roles()` decorators to restrict admin endpoints to Librarians only.
- Engineered the backend logic for space bookings, including a complex Prisma query (`findFirst` with `lt`/`gt` operators) to prevent overlapping time-slot conflicts.
- Built the server-side fine calculation logic (pure function `calculateFine`) for overdue books.

### Frontend Development
- Scaffolded a React SPA using Vite and styled it with custom, responsive Vanilla CSS.
- Implemented React Router for seamless navigation (Home, Catalog, Book Detail, Auth, Admin).
- Used the Context API and `useReducer` to build a persistent Reading List feature that saves to `localStorage`.
- Built a debounced search bar to optimize API requests and prevent server flooding.
- Designed the Auth pages with a premium split-screen layout.

### Advanced Feature (SDG 4)
- Designed and implemented the **Book Review & Rating system** end-to-end. This included adding the `Review` model to Prisma, creating the NestJS controller/service, and building the interactive React star-rating UI integrated into the `BookDetail` page.

### Testing & Deployment
- Wrote unit tests using Jest for the pure `calculateFine` function.
- Configured Railway for backend + database hosting, resolving complex Prisma version mismatches and internal networking issues.
- Configured Vercel for frontend hosting, including SPA rewrite rules and environment variable injection.