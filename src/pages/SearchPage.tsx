import { useState, useRef, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, Film, Calendar, Filter, X } from 'lucide-react';
import type { OMDbSearchResult } from '@/types/movie';
import { searchMovies } from '@/services/omdbApi';
import Footer from '@/components/Footer';

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [query, setQuery] = useState(initialQuery);
  const [year, setYear] = useState(searchParams.get('y') || '');
  const [type, setType] = useState(searchParams.get('t') || '');
  const [results, setResults] = useState<OMDbSearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(!!initialQuery);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (initialQuery) {
      performSearch(initialQuery, year, type);
    }
    inputRef.current?.focus();
  }, []);

  const performSearch = async (q: string, y: string, t: string) => {
    setLoading(true);
    setSearched(true);
    try {
      const response = await searchMovies(q, y || undefined, t || undefined);
      setResults(response.Search || []);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    if (!query.trim()) return;
    const params: Record<string, string> = {};
    if (query) params.q = query;
    if (year) params.y = year;
    if (type) params.t = type;
    setSearchParams(params);
    performSearch(query, year, type);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSearch();
  };

  const clearSearch = () => {
    setQuery('');
    setYear('');
    setType('');
    setResults([]);
    setSearched(false);
    setSearchParams({});
    inputRef.current?.focus();
  };

  const years = Array.from({ length: 50 }, (_, i) => String(2026 - i));
  const types = [
    { value: '', label: 'All Types' },
    { value: 'movie', label: 'Movie' },
    { value: 'series', label: 'Series' },
    { value: 'episode', label: 'Episode' },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <div className="mx-auto max-w-[84.375rem] px-5 pt-28 pb-20 md:px-8">
        <h1 className="section-title mb-4">Поиск фильмов</h1>
        <p className="mb-12 max-w-xl text-[#4d4d4d]">
          Введи название фильма, выбери год и тип — мы найдём всё, что тебе нужно.
        </p>

        {/* Search input */}
        <div className="mb-8">
          <div className="relative">
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Введи название фильма..."
              className="search-input pr-24"
            />
            <div className="absolute right-0 top-1/2 flex -translate-y-1/2 items-center gap-2">
              {query && (
                <button
                  onClick={clearSearch}
                  className="text-[#4d4d4d] transition-colors hover:text-[#fdfdfd]"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
              <button
                onClick={handleSearch}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fdfdfd] text-[#0a0a0a] transition-transform hover:scale-105"
              >
                <Search className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-12 flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-[#4d4d4d]" />
            <select
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="rounded-lg border border-[#333] bg-[#111] px-4 py-2.5 text-sm text-[#fdfdfd] outline-none transition-colors focus:border-[#fdfdfd]"
            >
              <option value="">All Years</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="rounded-lg border border-[#333] bg-[#111] px-4 py-2.5 text-sm text-[#fdfdfd] outline-none transition-colors focus:border-[#fdfdfd]"
          >
            {types.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
          <button onClick={handleSearch} className="btn-primary">
            <Search className="h-4 w-4" />
            Search
          </button>
        </div>

        {/* Loading */}
        {loading && (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="aspect-[2/3] animate-pulse rounded-xl bg-[#1a1a1a]"
              />
            ))}
          </div>
        )}

        {/* No results */}
        {!loading && searched && results.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <Film className="mb-4 h-16 w-16 text-[#222]" />
            <p className="text-lg text-[#4d4d4d]">Ничего не найдено</p>
            <p className="mt-2 text-sm text-[#333]">
              Попробуй изменить запрос или фильтры
            </p>
          </div>
        )}

        {/* Results */}
        {!loading && results.length > 0 && (
          <div>
            <p className="mb-6 text-sm text-[#4d4d4d]">
              Найдено {results.length} результатов
            </p>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {results.map((movie) => (
                <div
                  key={movie.imdbID}
                  className="movie-card group cursor-pointer"
                  onClick={() => navigate(`/movie/${movie.imdbID}`)}
                >
                  <div className="relative aspect-[2/3] overflow-hidden">
                    {movie.Poster !== 'N/A' ? (
                      <img
                        src={movie.Poster}
                        alt={movie.Title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#1a1a1a]">
                        <Film className="h-12 w-12 text-[#333]" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 transition-all duration-300 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0">
                      <h3 className="text-sm font-medium text-[#fdfdfd] line-clamp-2">
                        {movie.Title}
                      </h3>
                      <div className="mt-1 flex items-center gap-2 text-xs text-[#e5e5e5]">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {movie.Year}
                        </span>
                        <span className="capitalize text-[#4d4d4d]">{movie.Type}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
