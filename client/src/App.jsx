import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import {
  ReadingListProvider,
  useReadingList,
} from './context/ReadingListContext';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import HomePage from './pages/HomePage';
import BookDetail from './pages/BookDetail';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ReadingListPage from './pages/ReadingListPage';
import SpaceBookingPage from './pages/SpaceBookingPage';
import AdminBorrowRequests from './pages/admin/AdminBorrowRequests';
import CatalogPage from './pages/CatalogPage';

function Navigation() {
  const { readingList } = useReadingList();
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="nav-links">
          <Link to="/" className="nav-brand">
            <span>📚</span> My Library
          </Link>
          <Link to="/">Catalog</Link>
          <Link to="/reading-list">
            Reading List
            {readingList.length > 0 && (
              <span className="nav-badge">{readingList.length}</span>
            )}
          </Link>
          <Link to="/bookings">Book a Space</Link>
          {token && <Link to="/admin/requests">Admin</Link>}
        </div>

        <div className="flex-row">
          {token ? (
            <button onClick={handleLogout} className="btn btn-outline">
              Log out
            </button>
          ) : (
            <>
              <Link
                to="/login"
                style={{ color: 'var(--text-main)', fontWeight: '500' }}
              >
                Log in
              </Link>
              <Link to="/register" className="btn btn-primary">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <ReadingListProvider>
      <div className="app-container">
        <Navigation />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/catalog" element={<CatalogPage />} />{' '}
            {/* <-- New Route */}
            <Route path="/books/:id" element={<BookDetail />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/reading-list" element={<ReadingListPage />} />
            <Route
              path="/bookings"
              element={
                <ProtectedRoute>
                  <SpaceBookingPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/requests"
              element={
                <ProtectedRoute>
                  <AdminBorrowRequests />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>

        <footer className="footer">
          <p>
            © {new Date().getFullYear()} Library Management System. Built for
            SDG 4.
          </p>
        </footer>
      </div>
    </ReadingListProvider>
  );
}
