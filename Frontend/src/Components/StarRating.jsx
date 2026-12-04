import starFilledIcon from "../assets/icons/filledstar.svg";
import starEmptyIcon from "../assets/icons/emptystar.svg";
import Button from "./Button.jsx";

const STARS = [1, 2, 3, 4, 5];

export default function StarRating({
  value = 0,
  onChange,
  readOnly = false,
  allowClear = false,
  sizeClass = "size-[28px]",
  gapClass = "gap-[10px]",
  labelSuffix = "stars",
}) {
  if (readOnly) {
    return (
      <div className={`flex items-center ${gapClass}`}>
        {STARS.map((n) => (
          <img
            key={n}
            src={n <= value ? starFilledIcon : starEmptyIcon}
            alt=""
            className={sizeClass}
          />
        ))}
      </div>
    );
  }

  return (
    <div className={`flex items-center ${gapClass}`}>
      {STARS.map((n) => (
        <Button
          key={n}
          type="button"
          aria-label={`${n} ${n > 1 ? labelSuffix : "star"}`}
          aria-pressed={n === value}
          onClick={() => onChange(allowClear && n === value ? 0 : n)}
          className="transition-transform hover:scale-110"
          title={<img
            src={n <= value ? starFilledIcon : starEmptyIcon}
            alt=""
            className={sizeClass}
          />}
        />
      ))}
    </div>
  );
}
