import defaultImage from "../assets/images/emptyfav.png";

export default function EmptyState({ title, message, image = defaultImage, children }) {
  return (
    <div className="flex flex-col items-center text-center py-[32px] sm:py-[48px]">
      <img className="w-full max-w-[520px] object-contain" alt="" src={image} />

      <h2 className="mt-[24px] text-[24px] font-bold text-[#17243B]">{title}</h2>

      <p className="mt-[12px] max-w-[560px] text-[15px] sm:text-[20px] leading-[1.4] text-[#64748B] mb-[40px] sm:mb-[60px]">
        {message}
      </p>

      {children}
    </div>
  );
}