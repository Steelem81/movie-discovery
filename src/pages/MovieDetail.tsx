import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getMovieById, getPosterUrl } from '../api/tmdb'
import type { MovieDetail } from '../types/tmdb'

export default function MovieDetail(){
    const { id } = useParams()
    const navigate = useNavigate()

    const [movie, setMovie] = useState<MovieDetail | null>(null)
    const [loading, setLoading ] = useState(true)
    const [error, setError] = useState<string | null >(null)

    useEffect(() => {
        if (!id) return

        async function fetchMovie() {
            try{
                const data = await getMovieById(Number(id))
                setMovie(data)
            } catch (err) {
                setError('Could not load movie.')
            } finally {
                setLoading(false)
            }
        }
        
        fetchMovie()
        }, [id])

    if (loading) return <p>Loading...</p>
    if (error) return <p>{error}</p>
    if (!movie) return null

    const poster = getPosterUrl(movie.poster_path)

    return (
        <div>
            <button onClick={() => navigate(-1)}>Back</button>

            {poster && <img src={poster} alt={movie.title} />}

            <h1>{movie.title}</h1>
            {movie.tagline && <p><em>{movie.tagline}</em></p>}

            <p> {movie.vote_average.toFixed(1)}</p>
            {movie.runtime && <p>{movie.runtime } min</p>}
            <p>{movie.release_date}</p>

            <div>
                {movie.genres.map(genre => (
                    <span key={genre.id}>{genre.name}</span>
                ))}
            </div>

            <p>{movie.overview}</p>
        </div>
    )
}