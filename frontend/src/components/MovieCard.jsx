export default function MovieCard({ movie }) {
  return (
    <div style={{
      borderRadius: "12px",
      padding: "1rem",
      background: "linear-gradient(135deg, #ffeb3b, #ff9800)",
      boxShadow: "0 8px 16px rgba(0,0,0,0.15)",
      transition: "transform 0.3s",
    }}
      onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
      onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
    >
      <h3 style={{ color: "#111", marginBottom: "0.5rem" }}>{movie.title}</h3>
      <p><strong>Director:</strong> {movie.director}</p>
      <p><strong>Genre:</strong> {movie.genre}</p>
      <p><strong>Platform:</strong> {movie.platform}</p>
      <p><strong>Status:</strong> {movie.status}</p>
      {movie.episodes_watched !== undefined && <p><strong>Episodes watched:</strong> {movie.episodes_watched}</p>}
    </div>
  );
}
