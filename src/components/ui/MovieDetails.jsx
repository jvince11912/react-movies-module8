
import React, { useEffect, useState } from "react"
import {Link, useParams} from "react-router-dom";
import axios from "axios"

const API_KEY = import.meta.env.VITE_OMDB_API_KEY


const MovieDetails = () => {
    const {imdbID} = useParams();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true)
    const [imageError, setImageError] = useState(false)

    async function getMovieDetails() {
        try {
             console.log('inside getMovieDetails')
            setLoading(true);
            const movieData = await axios.get(
                `https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}`,
            );
            setMovie(movieData.data)
        } catch (error) {
            console.error("Error fetching movie details:", error)
        }
        finally {
            setTimeout(()=>{
                setLoading(false)
            },500)
        }
    }

    useEffect(()=> {
        console.log('before movie details')
        getMovieDetails();
        console.log('before movie details')
    }, [imdbID]);
     
if (loading) {
    return (
        <>
        <div class="movie-details__container">
           <div className="movie-details__content">
                  <div className="movie-details__poster--wrapper">
                        <div className="movie-details__poster--skeleton"></div>
                        <div className="movie-details__info--skeleton">
                            <div className="movie-details__title--skeleton"></div>
                            <div className="movie-details__info-line--skeleton"></div>
                            <div className="movie-details__info-line--skeleton"></div>
                            <div className="movie-details__info-line--skeleton"></div>                             
                        </div> 
                </div>
                <div class="movie-details__text--wrapper">
                    <div className="movie-details__detail--skeleton">
                        <div className="movie-details__detail-title--skeleton"></div>
                        <div className="movie-details__detail-text--skeleton"></div>
                    </div>
                      <div className="movie-details__detail--skeleton">
                         <div className="movie-details__detail-title--skeleton"></div>
                        <div className="movie-details__detail-text--skeleton"></div>
                        <div className="movie-details__detail-text--skeleton"></div>
                    </div>    
                      <div className="movie-details__detail--skeleton">
                       <div className="movie-details__detail-title--skeleton"></div>
                        <div className="movie-details__detail-text--skeleton"></div>
                    </div>    
                      <div className="movie-details__detail--skeleton">
                        <div className="movie-details__detail-title--skeleton"></div>
                        <div className="movie-details__detail-text--skeleton"></div>
                        <div className="movie-details__detail-text--skeleton"></div>
                    </div>    
                      <div className="movie-details__detail--skeleton">
                        <div className="movie-details__detail-title--skeleton"></div>
                        <div className="movie-details__detail-text--skeleton"></div>
                    </div>    
                      <div className="movie-details__detail--skeleton">
                       <div className="movie-details__detail-title--skeleton"></div>
                        <div className="movie-details__detail-text--skeleton"></div>
                    </div>    
                </div>
            </div>
        </div>
        </>
    )
}

if (!movie || movie.Response === "False") {
  return (
    <div className="main">
        <div className="movie-details__container">
            <p>Movie not found</p>
            <Link to="/" className="movie-details__back-link">
                ← Back to Home
            </Link>
        </div>
    </div> 
  )
}

const poster = movie.Poster !== "N/A" ? movie.Poster : "";
const secondRating = movie.Ratings?.[0]?.Value !== undefined  ?  movie.Ratings?.[0]?.Value 
        : null;
 
return (
    <div className="main">
       <div className="movie-details__container"> 
            <Link to="/" className="movie-details__back-link">
                ← Back to Home
            </Link>
            <div className="movie-details__content">
                <div className="movie-details__poster--wrapper">
                    <img
                        className="movie-details__poster"
                        src={poster}
                        alt={`${movie.Title} poster`}
                        onError={() => setImageError(true)}
                    />
                    <div className="movie-details__info">
                        <h1 className="movie-details__title">{movie.Title}</h1>
                        <p className="movie-details__year"><strong>Year: </strong>{movie.Year}</p>
                         {
                             secondRating !== null ? 
                             <p className="movie-details__rating"><strong>Rating: </strong>{`${secondRating}`}</p> 
                          : 
                            <p className="movie-details__rating"><strong>Rating: </strong>Not Available</p> 
                         }
                        <p className="movie-details__released"><strong>Released: </strong>{movie.Released}</p>
                    </div>
                </div>
                <div className="movie-details__text--wrapper">
                    <div className="movie-details__detail"><h3>Genre:</h3><p>{movie.Genre}</p></div>
                    <div className="movie-details__detail"><h3>Writers:</h3><p>{movie.Writer}</p></div>
                    <div className="movie-details__detail"><h3>Actors:</h3><p>{movie.Actors}</p></div>
                    <div className="movie-details__detail"><h3>Plot:</h3><p>{movie.Plot}</p></div>
                    <div className="movie-details__detail"><h3>Language:</h3><p>{movie.Language}</p></div>
                    <div className="movie-details__detail"><h3>Awards:</h3><p>{movie.Awards}</p></div>
                </div>
            </div>
        </div>
    </div>
)
 

}

export default MovieDetails;
