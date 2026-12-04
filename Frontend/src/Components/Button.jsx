export default function Button({
  title,
  image,
  imageClass = "",
  onClick,
  others = "",
  children,
  className,
  ...props
}) {
  return (
    <button
      onClick={onClick}
      className={className ?? `flex items-center gap-[8px] ${others}`}
      {...props}
    >
      {image && <img src={image} alt="" className={imageClass} />}
      {children ?? title}
    </button>
  );
}

