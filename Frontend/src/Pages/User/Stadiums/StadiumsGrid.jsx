import StadiumCard from "../../../Components/StadiumCard.jsx";
import Button from "../../../Components/Button.jsx";

export default function StadiumsGrid({ stadiums, loading, visible, onShowMore, isFavorite, onToggleFavorite, onViewDetails }) {
  const shown = stadiums.slice(0, visible);

  return (
    <section aria-live="polite">
      {loading ? (
        <p className="py-[60px] text-center text-[15px] text-[#64748B]">
          Loading stadiums...
        </p>
      ) : stadiums.length === 0 ? (
        <div className="rounded-[20px] border border-[#E2E8F0] bg-white px-[24px] py-[56px] text-center">
          <h3 className="text-[18px] font-bold text-[#17243B]">
            No stadiums found
          </h3>
          <p className="mt-[8px] text-[14px] text-[#64748B]">
            Try changing the date or adjusting your filters.
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-[20px] sm:grid-cols-2 xl:grid-cols-3">
            {shown.map((s) => (
              <StadiumCard
                key={s.id}
                stadium={s}
                isFavorite={isFavorite(s.id)}
                onToggleFavorite={onToggleFavorite}
                onViewDetails={onViewDetails}
              />
            ))}
          </div>

          {stadiums.length > visible && (
            <div className="mt-[28px] flex justify-center">
              <Button
                title="Show more"
                onClick={onShowMore}
                others="h-[46px] w-[220px] justify-center rounded-[10px] border-2 border-[#2563EB] bg-white text-[14px] font-bold text-[#2563EB] transition-colors hover:bg-[#2563EB] hover:text-white"
              />
            </div>
          )}
        </>
      )}
    </section>
  );
}
