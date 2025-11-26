import { Link } from "react-router-dom";

const MovieCard = ({
  movie: {
    id,
    title,
    vote_average,
    poster_path,
    release_date,
    original_language,
  },
}) => {
  return (
    <Link to={`/movie/${id}`} content={id}>
      <div
        className="movie-card w-3/4 lg:w-auto flex flex-col bg-amber-200 m-2 p-2 rounded-3xl mx-auto"
      >
        <img
          src={
            poster_path
              ? `https://image.tmdb.org/t/p/w500/${poster_path}`
              : "/no-image.jpg"
          }
          alt={title}
          className=" rounded-2xl "
        />

        <div className="mt-4">
          <h3>{title}</h3>
          <div className="content">
            <div className="rating flex">
              <img src="./star.svg" alt="Star Icon" className="w-6" />
              <p>{vote_average ? vote_average.toFixed(1) : "N/A"}&nbsp;</p>
              <span>•</span>
              <p className="capitalize">&nbsp;{original_language}&nbsp;</p>
              <span>•</span>
              <p className="capitalize">
                &nbsp;{release_date ? release_date.split("-")[0] : "N/A"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
