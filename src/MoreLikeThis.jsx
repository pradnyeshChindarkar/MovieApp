import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const BASE_URL = "https://api.themoviedb.org/3";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
};

const MoreLikeThis = ({ movieId }) => {
  const [error, setError] = useState("");
  const [movieSimilar, setMovieSimilar] = useState([]);

  const fetchSimilarMovies = async () => {
    try {
      const endpoint = `${BASE_URL}/movie/${movieId}/similar`;
      const response = await fetch(endpoint, API_OPTIONS);

      if (!response.ok) {
        throw new Error("Failed to fetch movies");
      }

      const data = await response.json();
      setMovieSimilar(data.results || []);
      console.log(movieSimilar);
    } catch (error) {
      setError(`Error occured while fetching movies: ${error.message}`);
    }
  };

  useEffect(() => {
    if (!movieId) return;
    fetchSimilarMovies();
  }, [movieId]);

  if (error) return <p>{error}</p>;

  return (
    <>
    
      {error ? (
        <p>{error}</p>
      ) : movieSimilar.length === 0 ? (
        <p>No similar movies found.</p>
      ) : (
        movieSimilar.map((v) => (
          <div className="flex items-center snap-start shrink-0" key={v.id}>
            <Link key={v.id}
            to={`/movie/${v.id}`}>
            <div>
              <img
                src={
                  v.backdrop_path
                    ? `https://image.tmdb.org/t/p/w500/${v.backdrop_path}`
                    : "/no-image.jpg"
                }
                alt={v.title}
                className={v.backdrop_path == null ? "w-[100%] h-72" : ""}
              />
              <p className="bg-white p-1 font-bold">🎬{v.title} | {v.release_date.split('-')[0]}</p>
            </div>
            </Link>
          </div>
        ))
      )}
    </>
  );
};

export default MoreLikeThis;
