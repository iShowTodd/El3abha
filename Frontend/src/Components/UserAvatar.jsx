const getInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export default function UserAvatar({
  name = "",
  photo = null,
  sizeClass = "size-[40px] text-[12px]",
  bgClass = "bg-[#EEF4FF]",
  className = "",
}) {
  return (
    <div
      className={`shrink-0 ${bgClass} rounded-full flex items-center justify-center font-bold text-[#2563EB] overflow-hidden ${sizeClass} ${className}`}
    >
      {photo ? (
        <img className="size-full object-cover" alt="" src={photo} />
      ) : (
        getInitials(name)
      )}
    </div>
  );
}
