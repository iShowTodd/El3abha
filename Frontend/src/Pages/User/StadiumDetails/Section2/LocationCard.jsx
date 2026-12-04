import pinIcon from "../../../../assets/icons/pin_location.svg";
import mapImage from "../../../../assets/images/Map.png";
import { Link } from "react-router-dom";

export default function LocationCard({ name, address, links }) {
  return (
    <section className="rounded-[20px] border border-[#E2E8F0] bg-white p-[20px]">
      <h2 className="text-[18px] font-bold text-[#17243B]">Location</h2>
      <p className="mt-[8px] text-[14px] text-[#64748B]">{address}</p>

      <div className="relative mt-[16px] overflow-hidden rounded-[12px]">
        <img src={mapImage}  className="h-[160px] w-full object-cover sm:h-[200px]" />
        <Link
          to={links.place}
          target="_blank"
          rel="noreferrer"
          className="absolute inset-0 flex items-center justify-center"
        >
          <span className="flex items-center gap-[8px] rounded-[10px] bg-[#2563EB] px-[16px] py-[10px] text-[14px] font-bold text-white">
            <img src={pinIcon} alt="" className="size-[16px] brightness-0 invert" />
            {name}
          </span>
        </Link>
      </div>

    </section>
  );
}
