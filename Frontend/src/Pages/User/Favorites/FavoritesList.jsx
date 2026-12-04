import StadiumCard from "../../../Components/StadiumCard.jsx";
import ExploreStadiumsLink from "./ExploreStadiumsLink.jsx";

export default function FavoritesList({ stadiums, onToggleFavorite }) {
  return (
    <>
      <div className="grid gap-[20px] grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {stadiums.map((s) => (
          <StadiumCard
            key={s.id}
            stadium={s}
            isFavorite
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>

      <ExploreStadiumsLink />
    </>
  );
}
