import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import "./styles.css";

const TMDB_API_KEY = "2843eaa9537aee8d013425d390adacea"; // Replace with your TMDB key
const TMDB_BASE_URL = "https://api.themoviedb.org/3";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [form, setForm] = useState({
    title: "",
    director: "",
    genre: "",
    platform: "",
    status: "",
    episodesWatched: 0,
    totalEpisodes: 0,
    avgEpisodesPerDay: 1,
    rating: 0,
    review: "",
    notes: "",
    watchTime: 0,
  });
  const [editId, setEditId] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [tmdbRecs, setTmdbRecs] = useState([]);

  // ---------------- Fetch movies on load ----------------
  useEffect(() => {
    fetchMovies();
  }, []);

  useEffect(() => {
    if (movies.length > 0) {
      generateRecommendations();
      fetchTMDBRecommendations();
    }
  }, [movies]);

  // ---------------- Fetch all movies ----------------
  const fetchMovies = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:5000/movies");
      setMovies(res.data);
    } catch (err) {
      console.error("Error fetching movies:", err);
    }
  };

  // ---------------- Handle Form Inputs ----------------
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: ["episodesWatched", "totalEpisodes", "avgEpisodesPerDay", "rating", "watchTime"].includes(name)
        ? Number(value)
        : value,
    });
  };

  const resetForm = () => {
    setForm({
      title: "",
      director: "",
      genre: "",
      platform: "",
      status: "",
      episodesWatched: 0,
      totalEpisodes: 0,
      avgEpisodesPerDay: 1,
      rating: 0,
      review: "",
      notes: "",
      watchTime: 0,
    });
  };

  // ---------------- Add or Edit Movie ----------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title) return alert("Title is required");

    try {
      if (editId) {
        await axios.put(`http://127.0.0.1:5000/movies/${editId}`, form);
        setEditId(null);
      } else {
        await axios.post("http://127.0.0.1:5000/movies", form);
      }
      resetForm();
      await fetchMovies();
    } catch (err) {
      console.error("Error saving movie:", err);
    }
  };

  // ---------------- Edit / Delete Movie ----------------
  const handleEdit = (movie) => {
    setForm({
      ...movie,
      episodesWatched: movie.episodesWatched || 0,
      totalEpisodes: movie.totalEpisodes || 0,
      avgEpisodesPerDay: movie.avgEpisodesPerDay || 1,
      rating: movie.rating || 0,
      watchTime: movie.watchTime || 0,
    });
    setEditId(movie.id);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://127.0.0.1:5000/movies/${id}`);
    fetchMovies();
  };

  // ---------------- Progress Estimate ----------------
  const estimateDaysRemaining = (movie) => {
    if (!movie.totalEpisodes || !movie.episodesWatched || !movie.avgEpisodesPerDay) return "-";
    const remaining = movie.totalEpisodes - movie.episodesWatched;
    return remaining > 0 ? Math.ceil(remaining / movie.avgEpisodesPerDay) : 0;
  };

  // ---------------- Local Recommendations ----------------
  const generateRecommendations = () => {
    if (movies.length === 0) return;

    const genreScores = {};
    movies.forEach((m) => {
      if (!m.genre) return;
      if (!genreScores[m.genre]) genreScores[m.genre] = { count: 0, ratingSum: 0 };
      genreScores[m.genre].count += 1;
      genreScores[m.genre].ratingSum += m.rating ? Number(m.rating) : 0;
    });

    const genreRank = Object.entries(genreScores)
      .map(([genre, data]) => ({
        genre,
        score: data.count * 0.7 + (data.ratingSum / data.count) * 0.3,
      }))
      .sort((a, b) => b.score - a.score);

    const topGenres = genreRank.slice(0, 3).map((g) => g.genre);
    const recommended = movies.filter(
      (m) => topGenres.includes(m.genre) && m.status !== "completed"
    );
    setRecommendations(recommended);
  };

  // ---------------- TMDB Recommendations ----------------
  const fetchTMDBRecommendations = async () => {
    try {
      const topRated = movies.filter((m) => m.rating).sort((a, b) => b.rating - a.rating)[0];
      if (!topRated) return;

      const searchRes = await axios.get(`${TMDB_BASE_URL}/search/movie`, {
        params: { api_key: TMDB_API_KEY, query: topRated.title },
      });

      const movieId = searchRes.data.results[0]?.id;
      if (!movieId) return;

      const recRes = await axios.get(`${TMDB_BASE_URL}/movie/${movieId}/recommendations`, {
        params: { api_key: TMDB_API_KEY },
      });

      setTmdbRecs(recRes.data.results.slice(0, 5));
    } catch (error) {
      console.error("TMDB fetch error:", error);
    }
  };

  // ---------------- UI Rendering ----------------
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🎬 MovieMate</h1>
        <p>Your personal movie & TV show tracker</p>
      </header>

      {/* Movie Form */}
      <section className="form-section">
        <form onSubmit={handleSubmit}>
          <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
          <input name="director" placeholder="Director" value={form.director} onChange={handleChange} />
          <input name="genre" placeholder="Genre" value={form.genre} onChange={handleChange} />
          <input name="platform" placeholder="Platform (Netflix, Prime...)" value={form.platform} onChange={handleChange} />
          <input name="status" placeholder="Status (watching/completed/wishlist)" value={form.status} onChange={handleChange} />
          <input name="totalEpisodes" placeholder="Total episodes" type="number" min="1" value={form.totalEpisodes} onChange={handleChange} />
          <input name="rating" placeholder="Rating (1–5)" type="number" min="1" max="5" value={form.rating} onChange={handleChange} />
          <input name="review" placeholder="Short Review" value={form.review} onChange={handleChange} />
          <input name="watchTime" placeholder="Watch time (hours)" type="number" min="0" value={form.watchTime} onChange={handleChange} />
          <button type="submit">{editId ? "Update Movie" : "Add Movie"}</button>
        </form>
      </section>

      {/* Movie Cards */}
      <section className="movies-grid">
        {movies.length === 0 ? (
          <p className="empty-msg">No movies added yet. Add one above!</p>
        ) : (
          movies.map((m, index) => (
            <div className="movie-card" key={m.id || index}>
              <h2>{m.title}</h2>
              <p><b>Director:</b> {m.director || "-"}</p>
              <p><b>Genre:</b> {m.genre || "-"}</p>
              <p><b>Platform:</b> {m.platform || "-"}</p>
              <p><b>Status:</b> {m.status || "-"}</p>
              {m.episodesWatched !== undefined && <p><b>Episodes Watched:</b> {m.episodesWatched}</p>}
              {m.totalEpisodes !== undefined && <p><b>Total Episodes:</b> {m.totalEpisodes}</p>}
              <p><b>Days Remaining:</b> {estimateDaysRemaining(m)}</p>
              {m.rating !== undefined && <p><b>Rating:</b> {m.rating} / 5</p>}
              {m.review && <p><b>Review:</b> {m.review}</p>}
              {m.notes && <p><b>Notes:</b> {m.notes}</p>}
              {m.watchTime !== undefined && <p><b>Watch Time:</b> {m.watchTime} hrs</p>}
              <button className="edit-btn" onClick={() => handleEdit(m)}>✏️ Edit</button>
              <button className="delete-btn" onClick={() => handleDelete(m.id)}>🗑️ Delete</button>
            </div>
          ))
        )}
      </section>

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <section className="recommendations-section">
          <h2>⭐ Recommended for You</h2>
          <div className="movies-grid">
            {recommendations.map((r) => (
              <div key={r.id || r.title} className="movie-card">
                <h3>{r.title}</h3>
                <p><b>Genre:</b> {r.genre}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {tmdbRecs.length > 0 && (
        <section className="recommendations-section">
          <h2>🎯 Recommended from TMDB</h2>
          <div className="movies-grid">
            {tmdbRecs.map((t) => (
              <div className="movie-card" key={t.id}>
                <h3>{t.title}</h3>
                <p>{t.release_date}</p>
                <p>{t.overview}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Chart */}
      <section className="chart-section">
        <h2>📊 Watch Time per Movie</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={movies}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="title" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="watchTime" fill="#5c7aea" />
          </BarChart>
        </ResponsiveContainer>
      </section>
    </div>
  );
}
