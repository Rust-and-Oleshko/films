import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star, Clock, Calendar, Film, User, Award, Globe, Heart, Play } from 'lucide-react';
import type { OMDbMovieDetail } from '@/types/movie';
import { getMovieDetails } from '@/services/omdbApi';
import VideoPlayer from '@/components/VideoPlayer';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import type { WatchedMovie } from '@/types/movie';

// Demo video URLs for different movies
const getDemoVideo = (imdbID: string) => {
  const videos: Record<string, string> = {
    tt0816692: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    tt1375666: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    tt0468569: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    tt1457767: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    tt0338013: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  };
  return videos[imdbID] || 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';
};

export default function MovieDetail() {
  const { id } = useParams<{ id: string }>();
  const [movie, setMovie] = useState<OMDbMovieDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [watched, setWatched] = useLocalStorage<WatchedMovie[]>('watched_movies', []);
  const [isWatched, setIsWatched] = useState(false);
  const [showPlayer, setShowPlayer] = useState(false);

  useEffect(() => {
    if (!id) return;
    const fetchMovie = async () => {
      setLoading(true);
      try {
        const data = await getMovieDetails(id);
        setMovie(data);
      } catch (error) {
        console.error('Error fetching movie:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchMovie();
  }, [id]);

  useEffect(() => {
    if (id) {
      setIsWatched(watched.some((m) => m.imdbID === id));
    }
  }, [id, watched]);

  const toggleWatched = () => {
    if (!movie || !id) return;
    if (isWatched) {
      setWatched((prev) => prev.filter((m) => m.imdbID !== id));
    } else {
      setWatched((prev) => [
        ...prev,
        {
          imdbID: id,
          title: movie.Title,
          poster: movie.Poster,
          watchedAt: new Date().toISOString(),
          rating: movie.imdbRating,
        },
      ]);
    }
    setIsWatched(!isWatched);
  };

  const handleWatch = () => {
    setShowPlayer(true);
    if (movie && id && !isWatched) {
      setWatched((prev) => [
        ...prev,
        {
          imdbID: id,
          title: movie.Title,
          poster: movie.Poster,
          watchedAt: new Date().toISOString(),
          rating: movie.imdbRating,
        },
      ]);
      setIsWatched(true);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0a0a0a]">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#333] border-t-[#fdfdfd]" />
      </div>
    );
  }

  if (!movie || movie.Response === 'False') {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0a0a0a]">
        <Film className="mb-4 h-16 w-16 text-[#222]" />
        <p className="text-lg text-[#4d4d4d]">Фильм не найден</p>
        <Link to="/" className="btn-primary mt-6">
          <ArrowLeft className="h-4 w-4" />
          На главную
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Navigation */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[84.375rem] items-center justify-between px-5 py-4 md:px-8">
          <Link
            to="/"
            className="flex items-center gap-2 text-sm text-[#fdfdfd] transition-opacity hover:opacity-70"
          >
            <ArrowLeft className="h-4 w-4" />
            Назад
          </Link>
          <button
            onClick={toggleWatched}
            className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all ${
              isWatched
                ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                : 'bg-white/10 text-[#fdfdfd] hover:bg-white/20'
            }`}
          >
            <Heart className={`h-4 w-4 ${isWatched ? 'fill-red-400' : ''}`} />
            {isWatched ? 'Просмотрено' : 'Отметить просмотренным'}
          </button>
        </div>
      </div>

      {/* Hero poster */}
      <div className="relative h-[60vh] md:h-[70vh]">
        {movie.Poster !== 'N/A' ? (
          <img
            src={movie.Poster}
            alt={movie.Title}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#111]">
            <Film className="h-24 w-24 text-[#222]" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-[84.375rem] px-5 -mt-32 md:px-8 md:-mt-48">
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Left: Poster & Actions */}
          <div className="flex-shrink-0 lg:w-80">
            <div className="overflow-hidden rounded-xl shadow-2xl">
              {movie.Poster !== 'N/A' ? (
                <img
                  src={movie.Poster}
                  alt={movie.Title}
                  className="w-full"
                />
              ) : (
                <div className="flex aspect-[2/3] w-full items-center justify-center bg-[#1a1a1a]">
                  <Film className="h-20 w-20 text-[#333]" />
                </div>
              )}
            </div>
            <button
              onClick={handleWatch}
              className="btn-primary mt-6 w-full"
            >
              <Play className="h-4 w-4" />
              {showPlayer ? 'Смотреть' : 'Начать просмотр'}
            </button>
          </div>

          {/* Right: Info */}
          <div className="flex-1">
            <h1 className="text-3xl font-medium text-[#fdfdfd] md:text-5xl">
              {movie.Title}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-[#4d4d4d]">
              {movie.Year && (
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {movie.Year}
                </span>
              )}
              {movie.Runtime && (
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {movie.Runtime}
                </span>
              )}
              {movie.Rated && (
                <span className="rounded bg-[#222] px-2 py-0.5 text-xs">
                  {movie.Rated}
                </span>
              )}
              {movie.imdbRating !== 'N/A' && (
                <span className="flex items-center gap-1 text-yellow-400">
                  <Star className="h-4 w-4 fill-yellow-400" />
                  {movie.imdbRating}/10
                </span>
              )}
            </div>

            {movie.Genre && (
              <div className="mt-4 flex flex-wrap gap-2">
                {movie.Genre.split(', ').map((genre) => (
                  <span
                    key={genre}
                    className="rounded-full border border-[#333] px-3 py-1 text-xs text-[#e5e5e5]"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            )}

            {movie.Plot && (
              <p className="mt-6 text-base leading-relaxed text-[#e5e5e5]">
                {movie.Plot}
              </p>
            )}

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {movie.Director && movie.Director !== 'N/A' && (
                <div className="flex items-start gap-3">
                  <User className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#4d4d4d]" />
                  <div>
                    <p className="text-xs text-[#4d4d4d]">Director</p>
                    <p className="text-sm text-[#fdfdfd]">{movie.Director}</p>
                  </div>
                </div>
              )}
              {movie.Actors && movie.Actors !== 'N/A' && (
                <div className="flex items-start gap-3">
                  <User className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#4d4d4d]" />
                  <div>
                    <p className="text-xs text-[#4d4d4d]">Cast</p>
                    <p className="text-sm text-[#fdfdfd]">{movie.Actors}</p>
                  </div>
                </div>
              )}
              {movie.Awards && movie.Awards !== 'N/A' && (
                <div className="flex items-start gap-3">
                  <Award className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#4d4d4d]" />
                  <div>
                    <p className="text-xs text-[#4d4d4d]">Awards</p>
                    <p className="text-sm text-[#fdfdfd]">{movie.Awards}</p>
                  </div>
                </div>
              )}
              {movie.Country && movie.Country !== 'N/A' && (
                <div className="flex items-start gap-3">
                  <Globe className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#4d4d4d]" />
                  <div>
                    <p className="text-xs text-[#4d4d4d]">Country</p>
                    <p className="text-sm text-[#fdfdfd]">{movie.Country}</p>
                  </div>
                </div>
              )}
            </div>

            {movie.Ratings && movie.Ratings.length > 0 && (
              <div className="mt-8">
                <h3 className="mb-4 text-sm font-medium text-[#4d4d4d]">Ratings</h3>
                <div className="flex flex-wrap gap-4">
                  {movie.Ratings.map((rating) => (
                    <div
                      key={rating.Source}
                      className="rounded-lg bg-[#111] px-4 py-3"
                    >
                      <p className="text-xs text-[#4d4d4d]">{rating.Source}</p>
                      <p className="text-lg font-medium text-[#fdfdfd]">
                        {rating.Value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Video Player */}
        {showPlayer && (
          <div className="mt-12">
            <h2 className="mb-4 text-2xl font-medium text-[#fdfdfd]">Смотреть</h2>
            <VideoPlayer
              videoUrl={getDemoVideo(id || '')}
              poster={movie.Poster !== 'N/A' ? movie.Poster : undefined}
            />
          </div>
        )}
      </div>

      {/* Spacer */}
      <div className="h-20" />
    </div>
  );
}
