import { useEffect, useState } from 'react';
import { api } from '../lib/api.js';
import BookCard from './BookCard.jsx';

export default function BookGrid({ genreId, search }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false; // guard against out-of-order responses
    setLoading(true);
    setError(null);

    const params = {};
    if (genreId) params.genreId = genreId;
    if (search) params.search = search;

    api
      .get('/books', { params })
      .then((res) => {
        if (cancelled) return;
        // Backend (Week 2) returns { data, meta } — support both shapes
        const payload = Array.isArray(res.data) ? res.data : res.data.data;
        setBooks(payload ?? []);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(
          err.response?.data?.message ?? err.message ?? 'Failed to load books',
        );
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [genreId, search]);

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-36 rounded-lg border border-gray-200 bg-gray-100 animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-md border border-red-200 bg-red-50 p-4 text-red-700">
        Could not load books: {error}
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="rounded-md border border-gray-200 bg-gray-50 p-8 text-center text-gray-600">
        No books matched your filters. Try clearing the search or picking a
        different genre.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {books.map((b) => (
        <BookCard key={b.id} book={b} />
      ))}
    </div>
  );
}
