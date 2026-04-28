export default function MovieCard({ movie, isSaved, onToggleFav, onOpen }) {
  return (
    <div className="movie-card" onClick={() => onOpen(movie.id)}>
      <div className="movie-poster">
        <div className="poster-placeholder">{movie.emoji}</div>
        <div className="movie-rating">★ {movie.rating}</div>
        <div
          className={`fav-btn ${isSaved ? "saved" : ""}`}
          onClick={(e) => { e.stopPropagation(); onToggleFav(movie.id); }}
          title={isSaved ? "Sevimlilardan chiqarish" : "Sevimlilariga qo'sh"}
        >
          {isSaved ? "⭐" : "☆"}
        </div>
      </div>
      <div className="movie-info">
        <div className="movie-title">{movie.title}</div>
        <div className="movie-meta">
          <span>{movie.year}</span>
          <span>{movie.duration}</span>
        </div>
        <div className="movie-genre">{movie.genre.join(" · ")}</div>
      </div>
    </div>
  );
}