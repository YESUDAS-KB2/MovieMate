import { useEffect, useState } from "react";
import { getMovies } from "../services/api";
import MovieCard from "../components/MovieCard";

export default function Home() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const res = await getMovies();
      setMovies(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: "2rem 5%", minHeight: "calc(100vh - 70px)" }}>
      <h2 style={{ marginBottom: "1.5rem", color: "#8e24aa" }}>My Movies & Shows</h2>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "1.5rem",
      }}>
        {movies.length ? movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        )) : <p style={{ fontSize: "1.2rem", color: "#555" }}>No movies added yet.</p>}
      </div>
    </div>
  );
}
