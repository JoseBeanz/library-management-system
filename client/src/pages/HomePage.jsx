// client/src/pages/HomePage.jsx
import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

export default function HomePage() {
  const { readingList } = useReadingList();
  const token = localStorage.getItem('token');

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      {/* Hero Section */}
      <div style={{ textAlign: 'center', padding: '4rem 0 3rem 0' }}>
        <h1
          style={{
            fontSize: '3.5rem',
            fontWeight: '800',
            letterSpacing: '-1.5px',
            lineHeight: '1.1',
            marginBottom: '1rem',
            color: 'var(--text-main)',
          }}
        >
          Welcome to <span style={{ color: 'var(--primary)' }}>My Library</span>
        </h1>
        <p
          style={{
            fontSize: '1.25rem',
            color: 'var(--text-muted)',
            maxWidth: '600px',
            margin: '0 auto 2.5rem auto',
          }}
        >
          Your digital hub for discovering books, managing your reading list,
          and booking quiet study spaces.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link
            to="/catalog"
            className="btn btn-primary"
            style={{ padding: '0.8rem 2rem', fontSize: '1rem' }}
          >
            Browse the Catalog
          </Link>
          {!token && (
            <Link
              to="/register"
              className="btn btn-outline"
              style={{ padding: '0.8rem 2rem', fontSize: '1rem' }}
            >
              Create an Account
            </Link>
          )}
        </div>
      </div>

      {/* Feature Cards */}
      <div className="grid-container" style={{ marginTop: '4rem' }}>
        {/* Catalog Card */}
        <Link
          to="/catalog"
          className="card"
          style={{ textAlign: 'center', padding: '2.5rem' }}
        >
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📚</div>
          <h3 className="card-title">Explore Books</h3>
          <p className="card-subtitle">
            Search thousands of titles by genre and author.
          </p>
        </Link>

        {/* Reading List Card */}
        <Link
          to="/reading-list"
          className="card"
          style={{ textAlign: 'center', padding: '2.5rem' }}
        >
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔖</div>
          <h3 className="card-title">Your Reading List</h3>
          <p className="card-subtitle">
            You have {readingList.length} book
            {readingList.length === 1 ? '' : 's'} saved.
          </p>
        </Link>

        {/* Space Booking Card */}
        <Link
          to="/bookings"
          className="card"
          style={{ textAlign: 'center', padding: '2.5rem' }}
        >
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🏛️</div>
          <h3 className="card-title">Book a Space</h3>
          <p className="card-subtitle">
            Reserve a quiet room for your next study session.
          </p>
        </Link>
      </div>
    </div>
  );
}
