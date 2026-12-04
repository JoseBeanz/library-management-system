import { Link, useNavigate } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext.jsx';

export default function Navbar() {
  const { readingList } = useReadingList();
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
      <div className="flex items-center gap-6">
        <Link to="/" className="text-xl font-bold text-gray-900 no-underline">
          📚 My Library
        </Link>
        <Link to="/reading-list" className="text-sm text-gray-700 no-underline">
          Reading List
          <span className="ml-2 inline-flex items-center justify-center rounded-full bg-indigo-600 px-2 py-0.5 text-xs font-semibold text-white">
            {readingList.length}
          </span>
        </Link>
        <Link to="/bookings" className="text-sm text-gray-700 no-underline">
          Book a Space
        </Link>
      </div>

      <div className="flex items-center gap-3 text-sm">
        {token ? (
          <button
            onClick={handleLogout}
            className="rounded-md border border-gray-300 px-3 py-1.5 text-gray-700 hover:bg-gray-50"
          >
            Log out
          </button>
        ) : (
          <>
            <Link to="/login" className="text-gray-700 no-underline">
              Log in
            </Link>
            <Link
              to="/register"
              className="rounded-md bg-indigo-600 px-3 py-1.5 text-white no-underline"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
