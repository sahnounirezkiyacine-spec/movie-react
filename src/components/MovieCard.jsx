import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => {
  return (
    <Link to={`/movie/${movie.id}`} style={{ textDecoration: "none", color: "white" }}>
      <div className="card">
        <img src={movie.posterURL} alt={movie.title} />
        <h3>{movie.title}</h3>
        <p>⭐ {movie.rate}</p>
      </div>
    </Link>
  );
};

export default MovieCard;
