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

// We extract the Navbar here so it can use the useReadingList hook inside the Provider
function Navigation() {
  const { readingList } = useReadingList();
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Left side: Logo and Links */}
          <div className="flex items-center gap-8">
            <Link
              to="/"
              className="text-xl font-bold text-indigo-600 tracking-tight flex items-center gap-2"
            >
              <span>📚</span> My Library
            </Link>
            <div className="hidden md:flex gap-6">
              <Link
                to="/"
                className="text-slate-600 hover:text-indigo-600 font-medium transition-colors"
              >
                Catalog
              </Link>
              <Link
                to="/reading-list"
                className="text-slate-600 hover:text-indigo-600 font-medium transition-colors flex items-center gap-2"
              >
                Reading List
                {readingList.length > 0 && (
                  <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-2 py-0.5 rounded-full">
                    {readingList.length}
                  </span>
                )}
              </Link>
              <Link
                to="/bookings"
                className="text-slate-600 hover:text-indigo-600 font-medium transition-colors"
              >
                Book a Space
              </Link>
              {token && (
                <Link
                  to="/admin/requests"
                  className="text-slate-600 hover:text-indigo-600 font-medium transition-colors"
                >
                  Admin
                </Link>
              )}
            </div>
          </div>

          {/* Right side: Auth Buttons */}
          <div className="flex items-center gap-4">
            {token ? (
              <button
                onClick={handleLogout}
                className="text-slate-600 hover:text-red-600 font-medium transition-colors text-sm"
              >
                Log out
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-slate-600 hover:text-indigo-600 font-medium text-sm transition-colors"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <ReadingListProvider>
      <div className="min-h-screen flex flex-col">
        <Navigation />

        {/* Main Content Area */}
        <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/books/:id" element={<BookDetail />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/reading-list" element={<ReadingListPage />} />

            {/* Protected Routes */}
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

        {/* Footer */}
        <footer className="bg-white border-t border-slate-200 py-6 mt-auto">
          <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
            <p>
              © {new Date().getFullYear()} Library Management System. Built for
              SDG 4: Quality Education.
            </p>
          </div>
        </footer>
      </div>
    </ReadingListProvider>
  );
}
