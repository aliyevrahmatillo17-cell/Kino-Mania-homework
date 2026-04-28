export default function Navbar({ page, onNavigate, favCount }) {
  return (
    <nav>
      <button className="nav-logo" onClick={() => onNavigate("home")}>
        <span>KINO</span> KATALOGI
      </button>
      <div className="nav-links">
        <button
          className={`nav-link ${page === "home" ? "active" : ""}`}
          onClick={() => onNavigate("home")}
        >
          Bosh sahifa
        </button>
        <button
          className={`nav-link ${page === "favorites" ? "active" : ""}`}
          onClick={() => onNavigate("favorites")}
        >
          <span className="nav-fav-badge">
            ⭐ Sevimlilar
            <span className="badge">{favCount}</span>
          </span>
        </button>
      </div>
    </nav>
  );
}