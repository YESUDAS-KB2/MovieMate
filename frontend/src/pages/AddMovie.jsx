import { useState } from "react";
import { addMovie } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function AddMovie() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    director: "",
    genre: "",
    platform: "",
    status: "Watching",
    episodes_watched: 0,
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addMovie(form);
      navigate("/");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: "2rem 20%", minHeight: "calc(100vh - 70px)", background: "#e0f7fa" }}>
      <h2 style={{ marginBottom: "1.5rem", color: "#8e24aa" }}>Add a Movie / TV Show</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <input type="text" name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
        <input type="text" name="director" placeholder="Director" value={form.director} onChange={handleChange} required />
        <input type="text" name="genre" placeholder="Genre" value={form.genre} onChange={handleChange} required />
        <input type="text" name="platform" placeholder="Platform" value={form.platform} onChange={handleChange} required />
        <select name="status" value={form.status} onChange={handleChange}>
          <option value="Watching">Watching</option>
          <option value="Completed">Completed</option>
          <option value="Wishlist">Wishlist</option>
        </select>
        <input type="number" name="episodes_watched" placeholder="Episodes Watched" value={form.episodes_watched} onChange={handleChange} />
        <button type="submit" style={{
          padding: "0.7rem",
          background: "linear-gradient(90deg, #00bcd4, #8e24aa)",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          fontWeight: "bold",
          fontSize: "1rem"
        }}>Add Movie</button>
      </form>
    </div>
  );
}
