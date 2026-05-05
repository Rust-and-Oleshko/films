import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, Film } from 'lucide-react';
import type { OMDbSearchResult } from '@/types/movie';
import { searchMovies } from '@/services/omdbApi';

gsap.registerPlugin(ScrollTrigger);

const categories = [
  { id: 'popular', label: 'Popular', query: 'batman' },
  { id: 'top', label: 'Top Rated', query: 'godfather' },
  { id: 'new', label: 'New', query: '2024' },
  { id: 'classic', label: 'Classic', query: 'star wars' },
];

export default function MovieGrid() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [movies, setMovies] = useState<OMDbSearchResult[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      try {
        const response = await searchMovies(activeCategory.query);
        if (response.Search) {
          setMovies(response.Search.slice(0, 8));
        }
      } catch (error) {
        console.error('Error fetching movies:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, [activeCategory]);

  useEffect(() => {
    if (!sectionRef.current || loading) return;

    const cards = sectionRef.current.querySelectorAll('.movie-grid-card');
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      );
    });

    return () => ctx.revert();
  }, [movies, loading]);

  return (
    <section ref={sectionRef} className="bg-[#0a0a0a] py-20 md:py-32">
      <div className="mx-auto max-w-[84.375rem] px-5 md:px-8">
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="section-title">Browse Movies</h2>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                  activeCategory.id === cat.id
                    ? 'bg-[#fdfdfd] text-[#0a0a0a]'
                    : 'border border-[#333] text-[#4d4d4d] hover:border-[#666] hover:text-[#fdfdfd]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="aspect-[2/3] animate-pulse rounded-xl bg-[#1a1a1a]"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {movies.map((movie) => (
              <div
                key={movie.imdbID}
                className="movie-grid-card movie-card group cursor-pointer"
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
        )}
      </div>
    </section>
  );
}
