import pinIcon from "../../../../assets/icons/pin_location.svg";

export default function LocationCard({ name, address, links }) {
  return (
    <section className="rounded-[20px] border border-[#E2E8F0] bg-white p-[20px]">
      <h2 className="text-[18px] font-bold text-[#17243B]">Location</h2>
      <p className="mt-[8px] text-[14px] text-[#64748B]">{address}</p>

      <div className="mt-[16px] overflow-hidden rounded-[12px] border border-[#E2E8F0]">
        <iframe
          title={`Map of ${name}`}
          src={links.embed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block h-[200px] w-full border-0 sm:h-[240px]"
        />
      </div>

      <div className="mt-[12px] flex flex-col gap-[10px] sm:flex-row">
        <a
          href={links.place}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-[44px] flex-1 items-center justify-center gap-[8px] rounded-[10px] bg-[#2563EB] px-[16px] text-[14px] font-bold text-white transition-colors hover:bg-[#1D4ED8]"
        >
          <img src={pinIcon} alt="" className="size-[16px] brightness-0 invert" />
          Open in Google Maps
        </a>
        <a
          href={links.directions}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-[44px] flex-1 items-center justify-center rounded-[10px] border border-[#2563EB] px-[16px] text-[14px] font-bold text-[#2563EB] transition-colors hover:bg-[#EFF6FF]"
        >
          Get directions
        </a>
      </div>
    </section>
  );
}
