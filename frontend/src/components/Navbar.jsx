import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{
      padding: "1rem 2rem",
      background: "linear-gradient(90deg, #00bcd4, #8e24aa)",
      color: "#fff",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }}>
      <h1 style={{ fontSize: "1.8rem", fontWeight: "bold" }}>MovieMate</h1>
      <div>
        <Link to="/" style={{ color: "#fff", marginRight: "1.5rem", textDecoration: "none", fontWeight: "500" }}>Home</Link>
        <Link to="/add" style={{ color: "#fff", textDecoration: "none", fontWeight: "500" }}>Add Movie</Link>
      </div>
    </nav>
  );
}
