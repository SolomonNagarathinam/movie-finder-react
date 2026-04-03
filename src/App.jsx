import { useState, useEffect } from "react";
import { fetchMovies } from "./service/api";
import "./App.css";
function App() {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    if (!search) return;

    const getData = async () => {
      const data = await fetchMovies(search);
      setMovies(data.Search || []);
    };

    getData();
  }, [search]);

  return (
    <div>
      <h1>Movie Finder</h1>

      <input
        className="movie-finder-search-bar"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Enter movie name"
      />

      <div className="movie-grid">
        {movies.map((movie) => (
          <div className="movie-block" key={movie.imdbID}>
            <div className="poster-img"> <img src={movie.Poster}/> </div>
            <div className="movie-title">{movie.Title}, ({movie.Year})</div>  
           
          </div>
          
        ))}
      </div>
    </div>
  );
}

export default App;