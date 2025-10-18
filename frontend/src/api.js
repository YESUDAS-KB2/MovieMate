import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:5000",
});

export const getMovies = () => API.get("/movies");
export const addMovie = (movie) => API.post("/movies", movie);
export const deleteMovie = (id) => API.delete(`/movies/${id}`);
