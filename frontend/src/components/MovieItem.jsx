import React from "react";

const MovieItem = ({ movie, onDelete }) => {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px", borderRadius: "8px" }}>
      <h3>{movie.title}</h3>
      <p><strong>Director:</strong> {movie.director}</p>
      <p><strong>Genre:</strong> {movie.genre}</p>
      <p><strong>Platform:</strong> {movie.platform}</p>
      <p><strong>Status:</strong> {movie.status}</p>
      <button onClick={() => onDelete(movie.id)}>Delete</button>
    </div>
  );
};

export default MovieItem;
