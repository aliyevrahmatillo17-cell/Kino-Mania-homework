import MOVIES from "../data/movies";

export default function FavoritesPage({ favorites, onRemove, onClearAll, onOpenDetail, onGoHome }) {
  const favMovies = favorites.map((id) => MOVIES.find((m) => m.id === id)).filter(Boolean);

  return (
    <div className="page">
      <div className="favorites-header">
        <div>
          <h1>MENING <em>SEVIMLILARIM</em></h1>
          <p>{favorites.length} ta film saqlangan</p>
        </div>
        <button className="btn-clear-all" onClick={onClearAll}>Hammasini tozalash</button>
      </div>

      <div className="favorites-list">
        {favMovies.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">⭐</div>
            <h3>SEVIMLILAR BO'SH</h3>
            <p>Hali hech qanday film saqlanmagan. Katalogdan filmlar qo'shing.</p>
            <button className="btn-primary" onClick={onGoHome}>Katalogga o'tish</button>
          </div>
        ) : (
          favMovies.map((m) => (
            <div key={m.id} className="fav-item" onClick={() => onOpenDetail(m.id)}>
              <div className="fav-thumb">{m.emoji}</div>
              <div className="fav-info">
                <div className="fav-title">{m.title}</div>
                <div className="fav-meta">
                  <span>{m.year}</span>
                  <span>{m.genre.join(" · ")}</span>
                  <span>{m.duration}</span>
                </div>
                <div className="fav-rating">★ {m.rating}</div>
              </div>
              <button
                className="fav-remove"
                onClick={(e) => { e.stopPropagation(); onRemove(m.id); }}
                title="O'chirish"
              >
                ×
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}