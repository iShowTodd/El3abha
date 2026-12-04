import heartFilled from "../assets/icons/heart.svg";
import { formatRating } from "../utils/bookingUtils.js";
import heartOutline from "../assets/icons/empty_heart.svg";
import pinIcon from "../assets/icons/pin_location.svg";
import { useNavigate } from "react-router-dom";
import Button from "./Button.jsx";

export default function StadiumCard({
  stadium,
  isFavorite = false,
  onToggleFavorite,
  onViewDetails,
}) {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    if (onViewDetails) onViewDetails(stadium);
    else navigate(`/stadiums/${stadium.id}`);
  };

  return (
    <article className="w-full bg-white rounded-[24px] border border-[#E2E8F0] overflow-hidden flex flex-col">
      <div className="relative">
        <img
          className="w-full aspect-[16/10] object-cover"
          alt={stadium.name}
          src={stadium.image}
        />
        <Button
          onClick={() => onToggleFavorite(stadium.id)}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          aria-pressed={isFavorite}
          className="absolute top-[12px] right-[12px] size-[40px] bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform"
          title={<img
            className="size-[20px] object-contain"
            alt=""
            src={isFavorite ? heartFilled : heartOutline}
          />}
        />
      </div>

      <div className="p-[20px] flex flex-col gap-[5px] flex-1">
        <h3 className="text-[16px] sm:text-[18px] font-bold text-[#17243B] break-words">
          {stadium.name}
        </h3>

        <p className="text-[12px] sm:text-[13px] font-semibold text-[#2563EB]">
          {stadium.sport} · {formatRating(stadium.rating, stadium.reviews)}
        </p>

        <p className="flex items-center gap-[6px] text-[12px] sm:text-[13px] text-[#64748B]">
          <img
            className="size-[14px] sm:size-[16px] object-contain"
            alt=""
            src={pinIcon}
          />
          {stadium.area} · {stadium.city}
        </p>

        <div className="mt-auto pt-[10px] flex flex-wrap items-center justify-between gap-[12px]">
          <p className="text-[#2563EB]">
            <span className="text-[15px] sm:text-[16px] font-bold">EGP {stadium.price}</span>
            <span className="text-[12px] text-[#64748B] font-medium"> / hour</span>
          </p>
          <Button
            onClick={handleViewDetails}
            className="h-[36px] w-[120px] rounded-[10px] border-2 border-[#2563EB] text-[#2563EB] text-[13px] sm:text-[14px] font-bold hover:bg-[#2563EB] hover:text-white transition-colors"
            title="View details"
          />
        </div>
      </div>
    </article>
  );
}