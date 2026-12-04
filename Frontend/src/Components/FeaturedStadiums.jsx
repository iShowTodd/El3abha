import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./Header.jsx";
import StadiumCard from "./StadiumCard.jsx";
import { useAuth } from "../Context/Auth/AuthContext.js";
import { useFavorites } from "../Context/Favorites/FavoritesContext.js";

const FEATURED_COUNT = 4;

export default function FeaturedStadiums({ stadiums, loading, onGuestFavorite }) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { favoriteIds, toggleFavorite } = useFavorites();

  const featured = useMemo(
    () =>
      [...stadiums]
        .sort((a, b) => b.rating - a.rating || b.reviews - a.reviews)
        .slice(0, FEATURED_COUNT),
    [stadiums],
  );

  const handleToggleFavorite = (id) => {
    if (!user) {
      onGuestFavorite?.();
      return;
    }
    toggleFavorite(id);
  };

  return (
    <section className="px-[16px] sm:px-[24px] lg:px-[32px] py-[40px] sm:py-[56px]">
      <div className="mb-[24px]">
        <Header
          as="h2"
          title="Featured stadiums"
          subtitle="Popular venues ready for your next match."
          button={{ title: "Explore all stadiums", onClick: () => navigate("/stadiums") }}
        />
      </div>

      {loading ? (
        <p className="py-[60px] text-center text-[15px] text-[#64748B]">
          Loading stadiums...
        </p>
      ) : (
        <div className="grid gap-[20px] grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {featured.map((s) => (
            <StadiumCard
              key={s.id}
              stadium={s}
              isFavorite={Boolean(user) && favoriteIds.includes(s.id)}
              onToggleFavorite={handleToggleFavorite}
            />
          ))}
        </div>
      )}
    </section>
  );
}