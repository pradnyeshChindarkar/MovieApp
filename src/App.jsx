import { useState, useEffect } from "react";
import { useDebounce } from "react-use";
import { Routes, Route } from "react-router-dom";

import { updateWordRank, fetchTrendingMovies } from "./dbops.js";

import MovieDetails from "./MovieDetails.jsx";
import Search from "./Search";
import Preloader from "./Preloader";
import MovieCard from "./MovieCard";

const BASE_URL = "https://api.themoviedb.org/3";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
};

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [movieList, setMovieList] = useState([]);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const [debounceSearchTerm, setDebounceSearchTerm] = useState("");

  useDebounce(() => setDebounceSearchTerm(searchTerm), 500, [searchTerm]);

  const fetchMovies = async (query = "") => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const endpoint = query
        ? `${BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
        : `${BASE_URL}/discover/movie?sort_by=popularity.desc`;
      const response = await fetch(endpoint, API_OPTIONS);

      if (!response.ok) {
        throw new Error("Failed to fetch movies");
      }

      const data = await response.json();

      if (data.Response === "False") {
        setErrorMessage(data.Error || "Enable to fetch movies.");
        setMovieList([]);
        return;
      }

      setMovieList(data.results || []);
      if (searchTerm.length > 0) {
        updateWordRank(searchTerm, data.results[0]);
      }
    } catch (error) {
      console.error(`Error found fetching movies: ${error}`);
      setErrorMessage("Enable to fetch movies. Please try after some time!");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies(debounceSearchTerm);
  }, [debounceSearchTerm]);

  const loadTrendingMovies = async () => {
    try {
      const movies = await fetchTrendingMovies();
      setTrendingMovies(movies);
    } catch (error) {
      console.error(`Error fetching trending movies: ${error}`);
    }
  };

  useEffect(() => {
    loadTrendingMovies();
  }, []);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <main>
            <div>
              <header className="p-8 flex justify-center flex-col items-center bg-[linear-gradient(to_top,rgba(255,255,255,1),rgba(255,255,255,0.2)),url('/bg-hero.png')] bg-center bg-cover bg-no-repeat ">
                <img src="/moviehero.png" className="w-1/3 rounded-xl" />
                <p className="mt-4 text-center text-3xl font-bold">
                  Find Movies You'll Enjoy Without The Hassel
                </p>
              </header>
            </div>

            <section className="md:px-8 lg:px-44" id="TrendingMovies">
              <div className="trending">
              
                <div className="overflow-x-auto whitespace-nowrap snap-x snap-mandatory scrollbar-hide">
                  <ul className="flex flex-row flex-nowrap gap-7">
                    {trendingMovies.map((val, id) => (
                      <li
                        className="flex items-center snap-start shrink-0"
                        key={id}
                      >
                        <p
                          className="trendingText text-7xl lg:text-[6rem] mt-1 text-[#EF8354] mr-[-0.5rem]"
                          // style={{ textShadow: "1px 1px 10px gray" }}
                        >
                          {id + 1}
                        </p>
                        <img
                          className="w-24 lg:w-40 h-auto object-fit rounded-xl"
                          src={val.profile_picture}
                        ></img>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <br />
              <hr />
            </section>

            <div className="md:px-8 lg:px-44">
              <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
              <h1 className="text-xl ml-5 mt-8 font-bold">All Movies</h1>

              {isLoading ? (
                <Preloader />
              ) : errorMessage ? (
                <p className="text-red-500">{errorMessage}</p>
              ) : !(movieList.length < 1) ? (
                <div className="grid gap-4 grid-cols-1 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 place-items-center">
                  {movieList.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                  ))}
                </div>
              ) : (
                <p className="text-red-700 text-center">No results found!</p>
              )}
            </div>
          </main>
        }
      />

      <Route path="/movie/:id" element={<MovieDetails />} />
    </Routes>
  );
};

export default App;
