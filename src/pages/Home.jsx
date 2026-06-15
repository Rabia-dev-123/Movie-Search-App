import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { Spinner, ErrorMessage } from "../component/UI"
const API_KEY = import.meta.env.VITE_API_KEY



function MovieApp() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [search, setSearch] = useState("")
  const navigate = useNavigate()

  function fetchMovies(query) {
    setLoading(true)
    setError("")
    setMovies([])

    fetch(`https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.Response === "True") {
          setMovies(data.Search)
        } else {
          setError(data.Error)
        }
        setLoading(false)
      })
      .catch(() => {
        setError("Something went wrong. Please check your connection.")
        setLoading(false)
      })
  }

  useEffect(() => {
    fetchMovies("batman")
  }, [])

  function handleSearch() {
    if (search === "") return
    fetchMovies(search)
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      if (search.length >= 3) {
        fetchMovies(search)
      } else {
        setMovies([])
        setError(search.length > 0 ? "Type at least 3 characters to search" : "")
      }
    }, 500)
    return () => clearTimeout(timer)
  }, [search])

  return (
    <div className="container">
      <div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          placeholder="Search movies..."
        />
        <button onClick={handleSearch} disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>

        <h1>Movie List</h1>

        {loading && <Spinner />}
        {error && <ErrorMessage message={error} />}

        {!loading && !error && movies.length === 0 && (
          <p>No movies found. Try a different search.</p>
        )}

        {!loading && movies.length > 0 && (
          <p>Found {movies.length} results for "{search}"</p>
        )}

        <ul>
          {movies.map((movie) => (
            <li key={movie.imdbID} onClick={() => navigate(`/movie/${movie.imdbID}`)} style={{ cursor: "pointer" }}>
              <img
                src={movie.Poster !== "N/A"
                  ? movie.Poster
                  : "https://via.placeholder.com/100x150?text=No+Image"}
                alt={movie.Title}
                width="100"
              />
              <h3>{movie.Title}</h3>
              <p>{movie.Year}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default MovieApp;