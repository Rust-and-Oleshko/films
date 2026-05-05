import type { OMDbSearchResponse, OMDbMovieDetail } from '@/types/movie';

const API_KEY = '73b1f0ea'; // OMDb public demo API key
const BASE_URL = 'https://www.omdbapi.com';

export async function searchMovies(
  query: string,
  year?: string,
  type?: string
): Promise<OMDbSearchResponse> {
  const params = new URLSearchParams({
    apikey: API_KEY,
    s: query,
  });
  if (year) params.append('y', year);
  if (type) params.append('type', type);

  const response = await fetch(`${BASE_URL}/?${params}`);
  if (!response.ok) throw new Error('Failed to fetch movies');
  return response.json();
}

export async function getMovieDetails(imdbID: string): Promise<OMDbMovieDetail> {
  const params = new URLSearchParams({
    apikey: API_KEY,
    i: imdbID,
    plot: 'full',
  });

  const response = await fetch(`${BASE_URL}/?${params}`);
  if (!response.ok) throw new Error('Failed to fetch movie details');
  return response.json();
}

export async function searchByType(type: string, page = 1): Promise<OMDbSearchResponse> {
  const queries: Record<string, string> = {
    movie: 'action',
    series: 'game',
    episode: 'star',
  };
  const params = new URLSearchParams({
    apikey: API_KEY,
    s: queries[type] || 'movie',
    type,
    page: String(page),
  });

  const response = await fetch(`${BASE_URL}/?${params}`);
  if (!response.ok) throw new Error('Failed to fetch movies');
  return response.json();
}
