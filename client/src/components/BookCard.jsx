import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
  return (
    <Link
      to={`/books/${book.id}`}
      className="block rounded-lg border border-gray-200 bg-white p-4 shadow-sm hover:shadow-md transition-shadow no-underline"
    >
      <h3 className="text-lg font-semibold text-gray-900 mb-1">{book.title}</h3>
      <p className="text-sm text-gray-600 mb-2">by {book.author}</p>
      {book.genre && (
        <span className="inline-block rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700">
          {book.genre.name}
        </span>
      )}
      <p className="mt-3 text-xs text-gray-500">
        {book.availableCopies} of {book.totalCopies} available
      </p>
    </Link>
  );
}