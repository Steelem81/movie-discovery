import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { searchMovies, getPosterUrl } from '../api/tmdb'
import type { Movie } from '../types/tmdb'

export default function Home(){
    const [query, setQuery] = useState('')
    const [results, setResults] = useState<Movie[]>([])
    const [loading, setLoading ] = useState(false)
    const [error, setError] = useState<string | null >(null)

    const navigate = useNavigate()

    async function handleSearch(e: React.FormEvent) {
        e.preventDefault()
        if (!query.trim()) return

        setLoading(true)
        setError(null)

        try {
            const data = await searchMovies(query )
            setResults(data.results)
        } catch (err) {
            setError('Something went wrong. Please try again.')
        } finally {
            setLoading(false)
        }
    }
    
    return(
        <div>
            <h1> Movie Discovery</h1>
            <form onSubmit={handleSearch}>
                <input
                type = "text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search for movie..."
                />
                <button type = "submit" disabled={loading}>{loading ? 'Searching...' : 'Search'}</button>
            </form>

            { error && <p>{error}</p>}

            <div>
                {results.map( movie => (
                    <div key={movie.id} onClick={() => navigate(`/movie/${movie.id}`)}>
                        {getPosterUrl(movie.poster_path) ? (
                            <img src={getPosterUrl(movie.poster_path)!} alt={movie.title}/>
                        ) : (
                            <div>No Image</div>
                        )}
                        <h3>{movie.title}</h3>
                        <p>{movie.release_date?.slice(0, 4)}</p>
                        <p>{movie.vote_average.toFixed(1)}</p>
                    </div>
                ))}
            </div>
        </div>
    ) 
} 