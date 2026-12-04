import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext.jsx';

export default function ReadingListPage() {
  const { readingList, dispatch } = useReadingList();

  if (readingList.length === 0) {
    return (
      <div className="rounded-md border border-gray-200 bg-gray-50 p-8 text-center text-gray-600">
        Your reading list is empty.{' '}
        <Link to="/" className="text-indigo-600 hover:underline">
          Browse the catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">
          Reading List ({readingList.length})
        </h1>
        <button
          onClick={() => dispatch({ type: 'CLEAR_LIST' })}
          className="rounded-md border border-red-300 px-3 py-1.5 text-sm text-red-700 hover:bg-red-50"
        >
          Clear list
        </button>
      </div>

      <ul className="divide-y divide-gray-200 rounded-lg border border-gray-200">
        {readingList.map((book) => (
          <li key={book.id} className="flex items-center justify-between p-4">
            <div>
              <Link
                to={`/books/${book.id}`}
                className="font-medium text-gray-900 hover:underline"
              >
                {book.title}
              </Link>
              <p className="text-sm text-gray-600">by {book.author}</p>
            </div>
            <button
              onClick={() =>
                dispatch({ type: 'REMOVE_BOOK', payload: book.id })
              }
              className="text-sm text-red-600 hover:underline"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
