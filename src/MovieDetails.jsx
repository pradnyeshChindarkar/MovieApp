import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Preloader from "./Preloader";

import MoreLikeThis from "./MoreLikeThis";

const BASE_URL = "https://api.themoviedb.org/3/movie/";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
};

const MovieDetails = () => {
  const [movieDetails, setMovieDetails] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { id } = useParams();
  const fetchMovie = async () => {
    setErrorMessage("");
    setIsLoading(true);
    try {
      const response = await fetch(`${BASE_URL}${id}`, API_OPTIONS);

      if (!response.ok) {
        throw new Error("Failed to fetch movies");
      }

      const data = await response.json();
      setMovieDetails(data || {});
    } catch (error) {
      setErrorMessage(`${error}`);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMovie();
  }, [id]);

  return (
    <section className="bg-orange-100">
      <Link to="/">
        <div className="p-2 sticky top-0">
          <img className="mx-auto  p-3 rounded-full bg-white " src="/home.svg" />
        </div>
      </Link>
      <div className="p-10 lg:p-20 min-h-screen">
        {isLoading ? (
          <Preloader />
        ) : errorMessage ? (
          <p>{errorMessage}</p>
        ) : (
          <div>
            <div className="flex flex-col-reverse lg:flex-row lg:flex gap-5">
              <div>
                <p className="text-4xl font-semibold uppercase text-red-800">
                  {movieDetails.title}
                </p>
                <p className="text-md font-semibold uppercase text-gray-700">
                  {movieDetails.tagline ? `"${movieDetails.tagline}"` : ""}
                </p>
                <hr className="w-32 lg:w-[10em] h-1 bg-red-300 mb-3" />

                <p className="text-md mt-8">
                  <span className="font-semibold">
                    Description
                    <br />
                  </span>
                  {movieDetails.overview
                    ? `${movieDetails.overview}`
                    : "No Description."}
                </p>

                {movieDetails.status == "Released" ? (
                  <p className="mt-2 text-gray-700">
                    Released on {movieDetails.release_date.split("-")[0]}
                  </p>
                ) : (
                  <></>
                )}

                <ul className="flex gap-3 mt-4">
                  {movieDetails.genres?.map((val) => (
                    <li className="bg-rose-300 p-2 rounded-full" key={val.id}>
                      {val.name}
                    </li>
                  ))}
                </ul>
              </div>

              <img
                className="w-auto h-auto rounded-lg self-center"
                src={
                  movieDetails.backdrop_path
                    ? `https://image.tmdb.org/t/p/w500/${movieDetails.backdrop_path}`
                    : "/no-image.jpg"
                }
              />
            </div>

            <div className="moreLikeThis mt-12">
              <p className="text-3xl text-left font-medium pr-8">
                More Like This
              </p>
              <hr className="h-1 w-1/6 bg-red-300 mb-4" />
              <div className="overflow-x-auto whitespace-nowrap snap-x snap-mandatory scrollbar-hide">
                <div className="flex flex-row flex-nowrap gap-2">
                  {movieDetails && <MoreLikeThis movieId={movieDetails.id} />}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default MovieDetails;
