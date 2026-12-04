import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
  // Calculate average rating if reviews exist
  const avgRating = book.reviews?.length
    ? (
        book.reviews.reduce((acc, r) => acc + r.rating, 0) / book.reviews.length
      ).toFixed(1)
    : null;

  return (
    <Link
      to={`/books/${book.id}`}
      className="block rounded-lg border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow no-underline flex flex-col h-full"
    >
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-gray-900 mb-1 leading-tight">
          {book.title}
        </h3>
        <p className="text-sm text-gray-600 mb-3">by {book.author}</p>

        <div className="flex items-center gap-2 mb-3">
          {book.genre && (
            <span className="inline-block rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700">
              {book.genre.name}
            </span>
          )}
          {avgRating && (
            <span className="text-xs font-medium text-yellow-600 flex items-center gap-1">
              ★ {avgRating}
            </span>
          )}
        </div>
      </div>

      <p className="text-xs text-gray-500 mt-auto pt-4 border-t">
        {book.availableCopies} of {book.totalCopies} available
      </p>
    </Link>
  );
}
