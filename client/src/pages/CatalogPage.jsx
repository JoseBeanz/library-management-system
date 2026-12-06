// client/src/pages/HomePage.jsx
import { useState, useEffect, useCallback } from 'react';
import { api } from '../lib/api';
import SearchBar from '../components/SearchBar';
import BookGrid from '../components/BookGrid';

export default function HomePage() {
  const [search, setSearch] = useState('');
  const [genres, setGenres] = useState([]);
  const [genreId, setGenreId] = useState('');

  useEffect(() => { api.get('/genres').then(res => setGenres(res.data)); }, []);
  const handleSearch = useCallback(q => setSearch(q), []);

  return (
    <div>
      {/* Header Section */}
      <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
        <h1 className="page-title">Discover Your Next Read</h1>
        <p className="page-subtitle">Browse our curated collection of knowledge.</p>
      </div>

      {/* Filter Panel */}
      <div className="card" style={{ marginBottom: '3rem', padding: '1.5rem', flexDirection: 'row', gap: '1.5rem', alignItems: 'flex-end' }}>
        <div style={{ flex: 1 }}>
          <label className="form-label">Search Catalog</label>
          <SearchBar onSearch={handleSearch} />
        </div>
        <div style={{ width: '250px' }}>
          <label className="form-label">Filter by Genre</label>
          <select value={genreId} onChange={e => setGenreId(e.target.value)} className="form-select">
            <option value="">All Genres</option>
            {genres.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
          </select>
        </div>
      </div>

      {/* Results */}
      <BookGrid genreId={genreId} search={search} />
    </div>
  );
}
