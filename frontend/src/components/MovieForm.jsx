import React, { useState } from "react";

const MovieForm = ({ onAdd }) => {
  const [title, setTitle] = useState("");
  const [director, setDirector] = useState("");
  const [genre, setGenre] = useState("");
  const [platform, setPlatform] = useState("");
  const [status, setStatus] = useState("watching");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title) return;
    onAdd({ title, director, genre, platform, status });
    setTitle(""); setDirector(""); setGenre(""); setPlatform(""); setStatus("watching");
  };

  return (
    <form onSubmit={handleSubmit} style={{ margin: "20px 0" }}>
      <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
      <input placeholder="Director" value={director} onChange={(e) => setDirector(e.target.value)} />
      <input placeholder="Genre" value={genre} onChange={(e) => setGenre(e.target.value)} />
      <input placeholder="Platform" value={platform} onChange={(e) => setPlatform(e.target.value)} />
      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="watching">Watching</option>
        <option value="completed">Completed</option>
        <option value="wishlist">Wishlist</option>
      </select>
      <button type="submit">Add Movie</button>
    </form>
  );
};

export default MovieForm;
