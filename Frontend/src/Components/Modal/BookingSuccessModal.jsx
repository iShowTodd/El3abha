import Modal from "./Modal.jsx";
import Button from "../Button.jsx";

export default function BookingSuccessModal({ open, onOk, onGoToHistory }) {
  return (
    <Modal
      open={open}
      onClose={onOk}
      labelledBy="booking-success-title"
      maxWidth="max-w-[420px]"
      className="text-center"
    >
      <h2
        id="booking-success-title"
        className="mt-[4px] text-[20px] font-bold text-[#17243B]"
      >
        Booking request received
      </h2>
      <p className="mt-[8px] text-[14px] leading-[1.5] text-[#64748B]">
        Thank you! We’ll review your payment and update you. You can follow your
        booking status in your history.
      </p>
      <div className="mt-[20px] flex flex-col gap-[12px] sm:flex-row">
        <Button
          type="button"
          title="OK"
          onClick={onOk}
          others="h-[44px] flex-1 justify-center rounded-[10px] border border-[#2563EB] bg-white text-[14px] font-bold text-[#2563EB] hover:bg-[#EFF6FF]"
        />
        <Button
          type="button"
          title="Go to history"
          onClick={onGoToHistory}
          others="h-[44px] flex-1 justify-center rounded-[10px] bg-[#2563EB] text-[14px] font-bold text-white hover:bg-[#1D4ED8]"
        />
      </div>
    </Modal>
  );
}
