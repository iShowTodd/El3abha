import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../../Context/Auth/AuthContext.js";
import { useFavorites } from "../../../Context/Favorites/FavoritesContext.js";
import useStadiumDetails from "../../../Hooks/UseStadiumDetails.jsx";
import {
  buildAvailableSlots,
  calculatePayment,
  getGoogleMapsLinks,
  todayISO,
} from "../../../utils/bookingUtils.js";


export default function useStadiumDetailsLogic() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { favoriteIds, toggleFavorite } = useFavorites();

  const [date, setDate] = useState(todayISO);
  const [pickedHour, setPickedHour] = useState(null);
  const [promptMessage, setPromptMessage] = useState(null);

  const {
    stadium,
    bookedHours,
    hoursLoading,
    reviews,
    reviewsTotal,
    loading,
    loadingMore,
    loadMoreReviews,
  } = useStadiumDetails(id, date);

  const isFavorite = Boolean(user) && Boolean(stadium) && favoriteIds.includes(stadium.id);
  const links = stadium ? getGoogleMapsLinks(stadium.lat, stadium.lng) : null;
  const payment = stadium ? calculatePayment(stadium.price, stadium.depositPercent) : null;

  const slotsLoading = hoursLoading || bookedHours === null;
  const slots =
    stadium && !slotsLoading
      ? buildAvailableSlots(stadium.openFrom, stadium.openTo, bookedHours, date)
      : [];
  const hour = slots.includes(pickedHour) ? pickedHour : (slots[0] ?? null);

  const handleToggleFavorite = () => {
    if (!user) {
      setPromptMessage("Sign in to save stadiums to your favorites.");
      return;
    }
    toggleFavorite(stadium.id);
  };

  const handleContinue = () => {
    if (!user) {
      setPromptMessage("Please sign in to complete your booking.");
      return;
    }
    const params = new URLSearchParams({ stadium: stadium.id, date, hour });
    navigate(`/booking?${params.toString()}`);
  };

  return {
    loading,
    stadium,
    isFavorite,
    links,
    payment,
    handleToggleFavorite,

    date,
    setDate,
    slots,
    slotsLoading,
    hour,
    setPickedHour,
    handleContinue,

    reviews,
    reviewsTotal,
    loadingMore,
    loadMoreReviews,

    promptMessage,
    closePrompt: () => setPromptMessage(null),
    goToStadiums: () => navigate("/stadiums"),
  };
}