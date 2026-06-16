import type { MovieSearchResult, MovieDetail } from '../types/tmdb'

const BASE_URL = 'https://api.themoviedb.org/3'
const TOKEN = import.meta.env.VITE_TMDB_TOKEN



async function fetchFromTMDB<T>(endpoint: string, params: Record<string, string> = {}): Promise<T> {
    const url = new URL(`${BASE_URL}${endpoint}`)
   
    Object.entries(params).forEach(([key, value]) =>{
        url.searchParams.set(key, value)
    })


    const response = await fetch(url.toString(), {
        headers: {
            'Authorization': `Bearer ${TOKEN}`,
            'Content-Type': 'application/json'
        }
    })

    if(!response.ok){
        throw new Error(`TMDB API error ${response.status} ${response.statusText}`)
    }
    return response.json() as Promise<T>
}

export async function searchMovies(query: string, page = 1): Promise<MovieSearchResult> {
    return fetchFromTMDB<MovieSearchResult>('/search/movie', {
        query,
        page: String(page),
    })
}

export async function getMovieById(id: number): Promise<MovieDetail> {
    return fetchFromTMDB<MovieDetail>(`/movie/${id}`)
}

export function getPosterUrl(posterPath: string | null, size = 'w500'): string | null {
    if (!posterPath) return null
    return `https://image.tmdb.org/t/p/${size}${posterPath}`
}