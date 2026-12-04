import Button from "../../../Components/Button.jsx";
import BookingSuccessModal from "../../../Components/Modal/BookingSuccessModal.jsx";
import BookingSummary from "./BookingSummary.jsx";
import WhatHappensNext from "./WhatHappensNext.jsx";
import PlayerDetails from "./Section3/PlayerDetails.jsx";
import PaymentMethod from "./Section3/PaymentMethod.jsx";
import InstaPayTransfer from "./Section3/InstaPayTransfer.jsx";
import ReceiptUpload from "./Section3/ReceiptUpload.jsx";
import useBookingLogic from "./BookingLogic.jsx";

export default function Booking() {
  const {
    stadium,
    date,
    hour,
    payment,
    loading,
    isBookingMissing,
    form,
    errors,
    handleFieldChange,
    receipt,
    receiptError,
    dragging,
    setDragging,
    fileInputRef,
    chooseReceipt,
    handleDrop,
    removeReceipt,
    copiedKey,
    handleCopy,
    submitting,
    submitted,
    handleConfirm,
    closeSuccess,
    goToHistory,
    goToStadiums,
  } = useBookingLogic();

  if (loading) {
    return <main className="px-[16px] py-[80px] text-center">Loading booking...</main>;
  }

  if (isBookingMissing) {
    return (
      <main className="w-full bg-[#F5F7FB] px-[16px] py-[80px] text-center text-[15px] text-[#64748B]">
          <p>Booking details are incomplete.</p>
          <Button
            type="button"
            title="Choose a stadium"
            onClick={goToStadiums}
            others="mx-auto mt-[16px] h-[44px] justify-center rounded-[10px] bg-[#2563EB] px-[20px] text-white"
          />
      </main>
    );
  }

  return (
    <main className="w-full bg-[#F5F7FB]">
        <div className="mx-auto max-w-[1280px] px-[16px] sm:px-[24px] lg:px-[36px] py-[32px]">
          <h1 className="text-[28px] font-bold text-[#17243B]">Complete your booking</h1>
          <div className="mt-[24px] grid grid-cols-1 gap-[24px] lg:grid-cols-[1fr_380px]">
            <div className="order-2 flex flex-col gap-[20px] lg:order-1">
              <PlayerDetails form={form} errors={errors} onFieldChange={handleFieldChange} />
              <PaymentMethod>
                <InstaPayTransfer
                  paymentInfo={{ instapayAddress: stadium.instapayAddress, recipientName: stadium.name }}
                  deposit={payment.deposit}
                  copiedKey={copiedKey}
                  onCopy={handleCopy}
                />
                <ReceiptUpload
                  receipt={receipt}
                  receiptError={receiptError}
                  dragging={dragging}
                  setDragging={setDragging}
                  fileInputRef={fileInputRef}
                  onChoose={chooseReceipt}
                  onDrop={handleDrop}
                  onRemove={removeReceipt}
                />
              </PaymentMethod>
              <WhatHappensNext />
              <Button
                type="button"
                title={submitting ? "Submitting..." : "Confirm booking"}
                disabled={submitting}
                onClick={handleConfirm}
                others="h-[48px] justify-center rounded-[10px] bg-[#2563EB] text-white disabled:opacity-60"
              />
            </div>
            <aside className="order-1 lg:order-2 lg:sticky lg:top-[96px] lg:self-start">
              <BookingSummary stadium={stadium} date={date} hour={hour} payment={payment} />
            </aside>
          </div>
        </div>
        <BookingSuccessModal open={submitted} onOk={closeSuccess} onGoToHistory={goToHistory} />
    </main>
  );
}