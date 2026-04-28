import { useState } from "react";
import MOVIES from "../data/movies";
import MovieCard from "./MovieCard";

export default function HomePage({ favorites, onToggleFav, onOpenDetail }) {
  const [query, setQuery] = useState("");

  const filtered = MOVIES.filter(
    (m) =>
      m.title.toLowerCase().includes(query.toLowerCase()) ||
      m.genre.some((g) => g.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div className="page">
      <div className="home-hero">
        <h1>KINO <em>DUNYOSI</em></h1>
        <p>Eng yaxshi filmlarni kashf eting va sevimlilarga saqlang</p>
      </div>

      <div className="search-bar">
        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
        <input
          type="text"
          placeholder="Film nomini qidirish..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <p className="section-title">Barcha filmlar</p>

      <div className="movies-grid">
        {filtered.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            isSaved={favorites.includes(movie.id)}
            onToggleFav={onToggleFav}
            onOpen={onOpenDetail}
          />
        ))}
      </div>
    </div>
  );
}