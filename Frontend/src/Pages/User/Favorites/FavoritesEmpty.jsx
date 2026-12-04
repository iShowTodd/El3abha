import EmptyState from "../../../Components/EmptyState.jsx";
import ExploreStadiumsLink from "./ExploreStadiumsLink.jsx";

export default function FavoritesEmpty() {
  return (
    <EmptyState
      title="No favorites yet"
      message="Tap the heart on any stadium to save it here, so you can book your next game in seconds."
    >
      <ExploreStadiumsLink />
    </EmptyState>
  );
}
