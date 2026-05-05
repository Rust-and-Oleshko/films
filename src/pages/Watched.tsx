import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Clock, Film, Trash2, Star, Calendar } from 'lucide-react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import type { WatchedMovie } from '@/types/movie';
import gsap from 'gsap';

export default function Watched() {
  const [watched, setWatched] = useLocalStorage<WatchedMovie[]>('watched_movies', []);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || watched.length === 0) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.watched-card',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: 'power2.out' }
      );
    });
    return () => ctx.revert();
  }, [mounted, watched.length]);

  const removeMovie = (imdbID: string) => {
    setWatched((prev) => prev.filter((m) => m.imdbID !== imdbID));
  };

  const clearAll = () => {
    if (window.confirm('Очистить всю историю просмотров?')) {
      setWatched([]);
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0a0a0a]">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#333] border-t-[#fdfdfd]" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-20 pb-20">
      <div className="mx-auto max-w-[84.375rem] px-5 md:px-8">
        {/* Header */}
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Link
              to="/"
              className="mb-4 flex items-center gap-2 text-sm text-[#4d4d4d] transition-colors hover:text-[#fdfdfd]"
            >
              <ArrowLeft className="h-4 w-4" />
              На главную
            </Link>
            <h1 className="section-title flex items-center gap-3">
              <Clock className="h-8 w-8 text-[#4d4d4d]" />
              Просмотренные
            </h1>
            <p className="mt-2 text-[#4d4d4d]">
              {watched.length} {watched.length === 1 ? 'фильм' : watched.length < 5 ? 'фильма' : 'фильмов'}
            </p>
          </div>
          {watched.length > 0 && (
            <button
              onClick={clearAll}
              className="flex items-center gap-2 rounded-full border border-red-500/30 px-4 py-2 text-sm text-red-400 transition-all hover:bg-red-500/10"
            >
              <Trash2 className="h-4 w-4" />
              Очистить историю
            </button>
          )}
        </div>

        {/* Movies grid */}
        {watched.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <Clock className="mb-4 h-16 w-16 text-[#222]" />
            <p className="text-lg text-[#4d4d4d]">История просмотров пуста</p>
            <p className="mt-2 max-w-md text-sm text-[#333]">
              Начни просматривать фильмы, и они появятся здесь. Все данные хранятся локально в твоём браузере.
            </p>
            <Link to="/search" className="btn-primary mt-8">
              <Film className="h-4 w-4" />
              Найти фильмы
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {watched.map((movie) => (
              <div
                key={movie.imdbID}
                className="watched-card movie-card group relative"
                style={{ opacity: 0 }}
              >
                <Link to={`/movie/${movie.imdbID}`}>
                  <div className="relative aspect-[2/3] overflow-hidden">
                    {movie.poster && movie.poster !== 'N/A' ? (
                      <img
                        src={movie.poster}
                        alt={movie.title}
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
                        {movie.title}
                      </h3>
                      <div className="mt-1 flex items-center gap-2 text-xs text-[#e5e5e5]">
                        {movie.rating && (
                          <span className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            {movie.rating}
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {formatDate(movie.watchedAt)}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
                {/* Delete button */}
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    removeMovie(movie.imdbID);
                  }}
                  className="absolute top-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white/70 opacity-0 transition-all hover:bg-red-500 hover:text-white group-hover:opacity-100"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
