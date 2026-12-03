import "./App.css"
import React from 'react'
import { useState } from 'react'

const API_KEY = import.meta.env.VITE_OMDB_API_KEY

const App = () => {
  const [search, setSearch] = useState('')
  const [error, setError] = useState()
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)
  async function searchMovie(e) {
    e.preventDefault();
    let apikey = "8e815fee";
    let url = `https://www.omdbapi.com/?apikey=${apikey}&s=${encodeURIComponent(search)} `;
    try {
      setLoading(true);
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error("Movie search failed");
      }
      const data = await res.json();
      setResults(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <h1>Movie App</h1>
      <form onSubmit={searchMovie} >
        <input
          type="search"
          placeholder="Search for movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit">Search</button>
          { error && <span>{error}</span> }
      </form>
      <div className="movie-list">
        {results && results.Search.map((val) => (
          <div className="movies">
            <img src={val.Poster} />
            <h4>{val.Title}</h4>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
