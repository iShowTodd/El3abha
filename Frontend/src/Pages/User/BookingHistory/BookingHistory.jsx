import Header from "../../../Components/Header.jsx";
import StatCard from "../../../Components/StatCard.jsx";
import GamesPlayed from "../../../Components/GamesPlayed/GamesPlayed.jsx";
import CancelBookingModal from "../../../Components/Modal/CancelBookingModal.jsx";
import BookingDetailsModal from "../../../Components/Modal/BookingDetailsModal.jsx";
import BookingHistoryLogic from "./BookingHistoryLogic.jsx";

export default function BookingHistory() {
  const {
    firstName,
    loading,
    bookings,
    stats,
    activeDetails,
    cancelTarget,
    cancelling,
    cancelError,
    goStadiums,
    goAgain,
    openDetails,
    closeDetails,
    openCancel,
    closeCancel,
    confirmCancel,
  } = BookingHistoryLogic();


  if (loading) {
    return (
      <main className="w-full bg-[#F5F7FB] px-[16px] py-[80px] text-center text-[15px] text-[#64748B]">
        Loading your bookings...
      </main>
    );
  }

  return (
    <main className="w-full bg-[#F5F7FB]">
      <div className="mx-auto max-w-[1440px] px-[16px] sm:px-[24px] lg:px-[36px] pt-[32px] sm:pt-[40px] pb-[56px] lg:pb-[72px]">
        <Header
          title="Booking History"
          subtitle={`Welcome back, ${firstName}. Make more time for your game.`}
          button={{
            type: "button",
            title: "Book a stadium",
            onClick: goStadiums,
            others: `justify-center rounded-[10px] text-[14px] font-bold transition-colors bg-[#2563EB] text-white hover:bg-[#1D4ED8] h-[44px] px-[20px] md:h-[48px] md:px-[24px]`,
          }}
        />

        <div className="mt-[24px] grid grid-cols-3 gap-[12px] sm:gap-[20px]">
          {stats.map((s) => (
            <StatCard key={s.label} {...s} />
          ))}
        </div>

        <GamesPlayed
          bookings={bookings}
          onCancel={openCancel}
          onDetails={openDetails}
          expandable
          className="mt-[20px]"
        />
      </div>

      <BookingDetailsModal
        booking={activeDetails}
        onClose={closeDetails}
        onBookAgain={goAgain}
        onCancel={openCancel}
      />

      <CancelBookingModal
        booking={cancelTarget}
        busy={cancelling}
        error={cancelError}
        onKeep={closeCancel}
        onConfirm={confirmCancel}
      />
    </main>
  );
}
