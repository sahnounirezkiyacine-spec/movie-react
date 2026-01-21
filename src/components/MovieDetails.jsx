import { useParams, Link } from "react-router-dom";

const MovieDetails = ({ movies }) => {
  const { id } = useParams();

  const movie = movies.find((m) => m.id === Number(id));

  if (!movie) {
    return <h2 style={{ textAlign: "center" }}>Movie not found</h2>;
  }

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>{movie.title}</h1>

      <p style={{ maxWidth: "600px", margin: "20px auto" }}>
        {movie.details}
      </p>

      <p> Rating: {movie.rate}</p>

      <Link to="/">
        <button style={{ marginTop: "20px" }}>
          ⬅ Back to Home
        </button>
      </Link>
    </div>
  );
};

export default MovieDetails;
