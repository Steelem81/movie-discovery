

export interface Movie {
    id: number
    title: string
    overview: string
    poster_path: string | null
    release_date: string
    vote_average: number
    gener_ids: number[]
}

export interface MovieSearchResult {
    page: number
    results: Movie[]
    total_pages: number
    total_results: number
}

export interface MovieDetail extends Movie {
    backdrop_path: string
    runtime: number | null
    genres: Genre[]
    tagline: string
}

export interface Genre {
    id: number
    name: string
}