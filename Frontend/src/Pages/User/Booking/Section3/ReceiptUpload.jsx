import Button from "../../../../Components/Button.jsx";
import { MAX_RECEIPT_MB } from "../BookingLogic.jsx";
import { formatFileSize } from "../../../../utils/bookingUtils.js";

import uploadIcon from "../../../../assets/icons/Upload.svg";
import closeIcon from "../../../../assets/icons/close.png";

export default function ReceiptUpload({ receipt, receiptError, dragging, setDragging, fileInputRef, onChoose, onDrop, onRemove }) {
  return (
    <div className="rounded-[16px] border border-[#E2E8F0] p-[20px]">
      <h3 className="text-[16px] font-bold text-[#17243B]">
        2. Upload your transfer receipt
      </h3>
      <p className="mt-[8px] text-[14px] text-[#64748B]">
        Make sure the amount, recipient and transaction reference are clearly
        visible.
      </p>
    
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={`mt-[16px] flex flex-col items-center gap-[8px] rounded-[12px] border border-dashed p-[24px] text-center ${
          dragging
            ? "border-[#2563EB] bg-[#EFF6FF]"
            : "border-[#CBD5E1] bg-[#F8FAFC]"
        }`}
      >
        <img src={uploadIcon} alt="" className="size-[20px]" />
        <p className="text-[14px] font-bold text-[#17243B]">
          Drag your receipt here, or browse files
        </p>
        <p className="text-[12px] text-[#64748B]">
          JPG or PNG · Maximum {MAX_RECEIPT_MB} MB
        </p>
        <input
          ref={fileInputRef}
          type="file"
          accept=".jpg,.jpeg,.png"
          onChange={(e) => onChoose(e.target.files[0])}
          className="hidden"
        />
        <Button
          type="button"
          title="Choose receipt"
          onClick={() => fileInputRef.current?.click()}
          others="mt-[4px] h-[40px] justify-center rounded-[10px] border border-[#E2E8F0] bg-white px-[24px] text-[14px] font-bold text-[#2563EB] hover:bg-[#EFF6FF]"
        />
      </div>

      {receipt && (
        <div className="mt-[12px] flex items-center justify-between gap-[12px] rounded-[10px] bg-[#F1F5F9] px-[14px] py-[10px]">
          <p className="min-w-0 truncate text-[14px] text-[#17243B]">
            {receipt.name}{" "}
            <span className="text-[#64748B]">· {formatFileSize(receipt.size)}</span>
          </p>
          <Button
            type="button"
            image={closeIcon}
            imageClass="size-[14px]"
            onClick={onRemove}
            aria-label="Remove receipt"
            others="shrink-0"
          />
        </div>
      )}

      {receiptError && (
        <p className="mt-[8px] text-[13px] text-[#C0353F]">{receiptError}</p>
      )}

      <p className="mt-[12px] text-[13px] text-[#64748B]">
        Your booking is confirmed only after your payment has been reviewed.
      </p>
    </div>
  );
}