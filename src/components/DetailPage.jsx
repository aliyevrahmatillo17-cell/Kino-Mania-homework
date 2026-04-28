import MOVIES from "../data/movies";

export default function DetailPage({ movieId, favorites, onToggleFav, onBack }) {
  const movie = MOVIES.find((m) => m.id === movieId);
  if (!movie) return null;

  const isSaved = favorites.includes(movie.id);

  return (
    <div className="page">
      <div className="detail-back" onClick={onBack}>← Orqaga</div>
      <div className="detail-hero">
        <div className="detail-poster">{movie.emoji}</div>
        <div className="detail-content">
          <div className="detail-genre-tags">
            {movie.genre.map((g) => (
              <span key={g} className="genre-tag">{g}</span>
            ))}
          </div>
          <div className="detail-title">{movie.title}</div>
          <div className="detail-stats">
            <div className="detail-stat"><span className="star">★</span> <strong>{movie.rating}</strong></div>
            <div className="detail-stat">📅 <strong>{movie.year}</strong></div>
            <div className="detail-stat">⏱ <strong>{movie.duration}</strong></div>
            <div className="detail-stat">🌍 <strong>{movie.country}</strong></div>
          </div>
          <hr className="detail-divider" />
          <div className="detail-label">Qisqacha mazmun</div>
          <div className="detail-desc">{movie.desc}</div>
          <div className="detail-row">
            <span>Rejissyor: </span>
            <strong>{movie.director}</strong>
          </div>
          <div className="detail-actions">
            <button
              className={`btn-primary ${isSaved ? "remove" : ""}`}
              onClick={() => onToggleFav(movie.id)}
            >
              {isSaved ? "✕ Sevimlilardan chiqarish" : "⭐ Sevimlilariga qo'sh"}
            </button>
            <button className="btn-secondary" onClick={onBack}>← Katalogga qaytish</button>
          </div>
        </div>
      </div>
    </div>
  );
}