import Header from "../../../../Components/Header.jsx";
import { formatRating } from "../../../../utils/bookingUtils.js";

import heartFilled from "../../../../assets/icons/heart.svg";
import heartOutline from "../../../../assets/icons/empty_heart.svg";
import pinIcon from "../../../../assets/icons/pin_location.svg";

export default function StadiumHeader({ stadium, isFavorite, onToggleFavorite }) {
  const subtitle = (
    <span className="flex flex-wrap items-center gap-x-[6px]">
      <img src={pinIcon} alt="" className="size-[16px] object-contain" />
      {stadium.area}, {stadium.city} · {stadium.sport} ·{" "}
      {formatRating(stadium.rating, stadium.reviews)}
    </span>
  );

  const button = {
    type: "button",
    title: isFavorite ? "Saved" : "Save to favorites",
    image: isFavorite ? heartFilled : heartOutline,
    imageClass: "size-[18px] object-contain",
    onClick: onToggleFavorite,
    "aria-pressed": isFavorite,
  };

  return (
    <div>
      <Header
        title={stadium.name}
        subtitle={subtitle}
        button={button}
        buttonWrapperClassName="hidden md:block"
      />
    </div>
  );
}
