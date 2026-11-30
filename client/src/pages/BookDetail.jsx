import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../lib/api.js';

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    api
      .get(`/books/${id}`)
      .then((res) => {
        if (!cancelled) setBook(res.data);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.response?.status === 404 ? 'Book not found' : err.message);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-2xl space-y-4">
        <div className="h-8 w-2/3 rounded bg-gray-100 animate-pulse" />
        <div className="h-4 w-1/2 rounded bg-gray-100 animate-pulse" />
        <div className="h-24 w-full rounded bg-gray-100 animate-pulse" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-md border border-red-200 bg-red-50 p-4 text-red-700">
        {error} — <Link to="/">back to catalog</Link>
      </div>
    );
  }

  if (!book) return null;

  return (
    <article className="max-w-2xl space-y-4">
      <Link to="/" className="text-sm text-indigo-600 hover:underline">
        ← Back to catalog
      </Link>

      <div>
        <h1 className="text-3xl font-bold text-gray-900">{book.title}</h1>
        <p className="text-lg text-gray-600 mt-1">by {book.author}</p>
      </div>

      {book.genre && (
        <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700">
          {book.genre.name}
        </span>
      )}

      <dl className="grid grid-cols-2 gap-4 rounded-lg border border-gray-200 p-4 text-sm">
        <div>
          <dt className="text-gray-500">ISBN</dt>
          <dd className="font-medium text-gray-900">{book.isbn}</dd>
        </div>
        <div>
          <dt className="text-gray-500">Availability</dt>
          <dd className="font-medium text-gray-900">
            {book.availableCopies} of {book.totalCopies} available
          </dd>
        </div>
      </dl>
    </article>
  );
}