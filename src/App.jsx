import { useState } from "react";
import "./index.css";
import Navbar from "./components/Navbar";
import HomePage from "./components/HomePage";
import DetailPage from "./components/DetailPage";
import FavoritesPage from "./components/FavoritesPage";

export default function App() {
  const [page, setPage] = useState("home");
  const [currentMovieId, setCurrentMovieId] = useState(null);
  const [favorites, setFavorites] = useState([]);

  const toggleFav = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const openDetail = (id) => {
    setCurrentMovieId(id);
    setPage("detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigate = (target) => {
    setPage(target);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const clearAll = () => {
    if (favorites.length === 0) return;
    if (window.confirm("Barcha sevimlilarni o'chirmoqchimisiz?")) {
      setFavorites([]);
    }
  };

  return (
    <>
      <Navbar page={page} onNavigate={navigate} favCount={favorites.length} />

      {page === "home" && (
        <HomePage
          favorites={favorites}
          onToggleFav={toggleFav}
          onOpenDetail={openDetail}
        />
      )}

      {page === "detail" && (
        <DetailPage
          movieId={currentMovieId}
          favorites={favorites}
          onToggleFav={toggleFav}
          onBack={() => navigate("home")}
        />
      )}

      {page === "favorites" && (
        <FavoritesPage
          favorites={favorites}
          onRemove={toggleFav}
          onClearAll={clearAll}
          onOpenDetail={openDetail}
          onGoHome={() => navigate("home")}
        />
      )}
    </>
  );
}