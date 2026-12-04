import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../lib/api.js';
import { useReadingList } from '../context/ReadingListContext.jsx';
import ReviewSection from '../components/ReviewSection.jsx'; // <-- Import here

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { readingList, dispatch } = useReadingList();
  const inList = book ? readingList.some((b) => b.id === book.id) : false;

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    api
      .get(`/books/${id}`)
      .then((res) => {
        if (!cancelled) setBook(res.data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading)
    return <div className="animate-pulse h-64 bg-gray-100 rounded-lg"></div>;
  if (error)
    return (
      <div className="text-red-500 p-4 border rounded bg-red-50">
        Error: {error}
      </div>
    );
  if (!book) return null;

  return (
    <div className="max-w-4xl mx-auto">
      <Link
        to="/"
        className="text-sm text-indigo-600 hover:underline mb-6 inline-block"
      >
        ← Back to catalog
      </Link>

      {/* Book Info */}
      <div className="flex flex-col md:flex-row gap-8 mb-12">
        <div className="flex-1">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            {book.title}
          </h1>
          <p className="text-xl text-gray-600 mb-4">by {book.author}</p>

          {book.genre && (
            <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700 mb-6">
              {book.genre.name}
            </span>
          )}

          <dl className="grid grid-cols-2 gap-4 text-sm mb-8">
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

          <button
            onClick={() =>
              inList
                ? dispatch({ type: 'REMOVE_BOOK', payload: book.id })
                : dispatch({ type: 'ADD_BOOK', payload: book })
            }
            className={`px-6 py-3 rounded-md font-medium text-white transition-colors ${
              inList
                ? 'bg-red-500 hover:bg-red-600'
                : 'bg-indigo-600 hover:bg-indigo-700'
            }`}
          >
            {inList ? 'Remove from Reading List' : 'Add to Reading List'}
          </button>
        </div>
      </div>

      {/* New Advanced Feature: Reviews */}
      <ReviewSection bookId={book.id} />
    </div>
  );
}
