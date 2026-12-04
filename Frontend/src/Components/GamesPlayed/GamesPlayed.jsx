import Button from "../Button.jsx";
import FilterTabs from "../FilterTabs.jsx";
import Title from "../Title.jsx";
import GamesPlayedLogic from "./GamesPlayedLogic.jsx";
import BookingRow, { TABLE_COLUMNS } from "./BookingRow.jsx";
import EmptyGamesMessage from "./EmptyGamesMessage.jsx";

export default function GamesPlayed({ bookings, onCancel, onDetails, expandable = false, className = ""}) {
  const {
    activeFilter,
    tabItems,
    handleFilterChange,
    filteredBookings,
    visibleBookings,
    hasMore,
    viewAllLabel,
    handleViewAll,
    handleShowDetails,
    handleBookAgain,
    goToStadiums,
  } = GamesPlayedLogic({ bookings, expandable, onDetails });

  return (
    <section id="games-played" className={`bg-white rounded-[24px] border border-[#E2E8F0] p-[20px] sm:p-[32px] scroll-mt-[112px] ${className}`.trim()}>
      <Title title="Games played" />

      <FilterTabs
        items={tabItems}
        activeKey={activeFilter}
        onChange={handleFilterChange}
        className="mt-[20px] flex-wrap"
        buttonClassName="h-[33px] px-[20px] text-[14px] font-bold"
      />

      {filteredBookings.length === 0 ? (
        <div className="mt-[20px] border-t border-[#E2E8F0]">
          <EmptyGamesMessage filter={activeFilter} onExploreStadiums={goToStadiums} />
        </div>
      ) : (
        <>
          <div
            className={`hidden lg:grid ${TABLE_COLUMNS} gap-[16px] mt-[24px] pb-[12px] border-b border-[#E2E8F0] text-[12px] font-bold text-[#475569] uppercase`}
          >
            <span>Stadium</span>
            <span>Date &amp; time</span>
            <span>Paid</span>
            <span>Status</span>
            <span className="text-right">Action</span>
          </div>

          <ul className="mt-[8px] lg:mt-0 border-t border-[#E2E8F0] lg:border-t-0">
            {visibleBookings.map((booking) => (
              <BookingRow
                key={booking.id}
                booking={booking}
                onShowDetails={handleShowDetails}
                onCancel={onCancel}
                onBookAgain={handleBookAgain}
              />
            ))}
          </ul>

          {hasMore && (
            <div className="mt-[24px] flex justify-center">
              <Button
                type="button"
                title={viewAllLabel}
                onClick={handleViewAll}
                others="h-[52px] justify-center px-[28px] rounded-[12px] border border-[#E2E8F0] text-[16px] font-bold text-[#17243B] hover:text-[#2563EB] transition-colors"
              />
            </div>
          )}
        </>
      )}
    </section>
  );
}
