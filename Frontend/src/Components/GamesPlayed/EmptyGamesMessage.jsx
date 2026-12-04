import Button from "../Button.jsx";
import ballIcon from "../../assets/icons/ballIcon.svg";

const emptyStateText = {
  all: {
    title: "No games yet",
    text: "Book your stadium and your games will show up here",
  },
  upcoming: {
    title: "No upcoming games",
    text: "You don't have any games booked. Ready to plan your next one?",
  },
  pending: {
    title: "No pending games",
    text: "Bookings waiting for the stadium's approval will show up here.",
  },
  completed: {
    title: "No completed games",
    text: "Once you've played a game, it'll show up here.",
  },
  cancelled: {
    title: "No cancelled games",
    text: "Nice! All your bookings went ahead as planned.",
  },
  rejected: {
    title: "No rejected games",
    text: "You don't have any rejected bookings.",
  },
};

export default function EmptyGamesMessage({ filter, onExploreStadiums }) {
  const { title, text } = emptyStateText[filter] ?? emptyStateText.all;

  return (
    <div className="flex flex-col items-center text-center py-[40px]">
      <div className="size-[100px] rounded-full bg-[#BFD3FA] flex items-center justify-center">
        <div className="size-[66px] rounded-full bg-[#2563EB] flex items-center justify-center">
          <img src={ballIcon} alt="" className="size-[42px] object-contain" />
        </div>
      </div>
      <h3 className="mt-[28px] text-[22px] font-bold text-[#17243B]">{title}</h3>
      <p className="mt-[8px] max-w-[360px] text-[14px] text-[#17243B]">{text}</p>
      <Button
        type="button"
        title="Explore Stadiums"
        onClick={onExploreStadiums}
        others="mt-[28px] h-[46px] justify-center px-[32px] bg-[#2563EB] text-white text-[14px] font-bold rounded-[10px] border-2 border-[#2563EB] hover:bg-white hover:text-[#2563EB] transition-colors"
      />
    </div>
  );
}
