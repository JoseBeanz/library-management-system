import { Routes, Route } from 'react-router-dom';
import { ReadingListProvider } from './context/ReadingListContext';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import BookDetail from './pages/BookDetail';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ReadingListPage from './pages/ReadingListPage';
import SpaceBookingPage from './pages/SpaceBookingPage';
import AdminBorrowRequests from './pages/admin/AdminBorrowRequests';
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  return (
    <ReadingListProvider>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="max-w-6xl mx-auto p-6">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/books/:id" element={<BookDetail />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/reading-list" element={<ReadingListPage />} />
            <Route path="/bookings" element={<ProtectedRoute><SpaceBookingPage /></ProtectedRoute>} />
            <Route path="/admin/requests" element={<ProtectedRoute><AdminBorrowRequests /></ProtectedRoute>} />
          </Routes>
        </main>
      </div>
    </ReadingListProvider>
  );
}
