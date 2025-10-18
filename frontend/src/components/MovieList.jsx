import React, { useEffect, useState } from "react";
import MovieItem from "./MovieItem";
import { getMovies, deleteMovie } from "../api";

const MovieList = () => {
  const [movies, setMovies] = useState([]);
  const [filter, setFilter] = useState("");

  const fetchMovies = async () => {
    const data = await getMovies();
    setMovies(data);
  };

  useEffect(() => { fetchMovies(); }, []);

  const handleDelete = async (id) => {
    await deleteMovie(id);
    fetchMovies();
  };

  const filtered = movies.filter(m =>
    m.genre.toLowerCase().includes(filter.toLowerCase()) ||
    m.platform.toLowerCase().includes(filter.toLowerCase()) ||
    m.status.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div>
      <input
        placeholder="Filter by genre, platform, status..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        style={{ marginBottom: "10px" }}
      />
      {filtered.map(movie => (
        <MovieItem key={movie.id} movie={movie} onDelete={handleDelete} />
      ))}
    </div>
  );
};

export default MovieList;
