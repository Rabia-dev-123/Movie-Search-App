import { useState, useEffect } from "react"
import {useNavigate , useParams} from "react-router-dom"

const API_KEY = "b3443efc"

function MovieDetail() {
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [search, setSearch] = useState("")
  const navigate = useNavigate()
  const { imdbID } = useParams()
 useEffect(() =>{
    setLoading(true)
    setError("")
    setMovie(null)

    fetch(`https://www.omdbapi.com/?i=${imdbID}&apikey=${API_KEY}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.Response === "True") {
          setMovie(data)
        } else {
          setError(data.Error)
        }
        setLoading(false)
      })
      .catch(() => {
        setError("Something went wrong. Please check your connection.")
        setLoading(false)
      })
  }, [imdbID])
  if (loading) {
    return <p>Loading...</p>
  }
  if (error){
    return <ErorMessage meassage = {error}/>
  }
  if(!movie) return null;
  return (
  <div className="container">
    <button onClick={() => navigate(-1)}>← Back</button>

    <div style={{display: "flex", gap: "24px", marginTop: "24px"}}>
      <img
        src={movie.Poster !== "N/A"
          ? movie.Poster
          : "https://via.placeholder.com/200x300?text=No+Image"}
        alt={movie.Title}
        style={{width: "200px", borderRadius: "8px"}}
      />

      <div>
        <h1>{movie.Title}</h1>
        <p><strong>Year:</strong> {movie.Year}</p>
        <p><strong>Genre:</strong> {movie.Genre}</p>
        <p><strong>Director:</strong> {movie.Director}</p>
        <p><strong>Actors:</strong> {movie.Actors}</p>
        <p><strong>IMDB Rating:</strong> ⭐ {movie.imdbRating} / 10</p>
        <p style={{marginTop: "12px"}}>{movie.Plot}</p>
      </div>
    </div>
  </div>
)
}
export default MovieDetail;