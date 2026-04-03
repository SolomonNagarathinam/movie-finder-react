const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
export const fetchMovies = async (movie) => {
  const res = await fetch(
    `https://www.omdbapi.com/?s=${movie}&apikey=${API_KEY}`
  );
  return res.json();

};