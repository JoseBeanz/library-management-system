import { useState, useEffect, useCallback } from 'react';
import { api } from '../lib/api.js';
import SearchBar from '../components/SearchBar.jsx';
import GenreFilter from '../components/GenreFilter.jsx';
import BookGrid from '../components/BookGrid.jsx';

export default function HomePage() {
  // Shared state lives HERE — the lowest common parent of SearchBar,
  // GenreFilter, and BookGrid.
  const [search, setSearch] = useState('');
  const [genreId, setGenreId] = useState(undefined);
  const [genres, setGenres] = useState([]);

  // Load genre options once
  useEffect(() => {
    api
      .get('/genres')
      .then((res) => setGenres(res.data))
      .catch((err) => console.error('Failed to load genres:', err));
  }, []);

  // Stable callback so SearchBar's debounce effect doesn't re-schedule on every render
  const handleSearch = useCallback((q) => {
    setSearch(q.trim());
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Browse the Catalog</h1>
        <p className="text-sm text-gray-600 mt-1">
          Search by title or author, or filter by genre.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <SearchBar onSearch={handleSearch} />
        </div>
        <div className="sm:w-56">
          <GenreFilter genres={genres} value={genreId} onChange={setGenreId} />
        </div>
      </div>

      <BookGrid genreId={genreId} search={search} />
    </div>
  );
}
