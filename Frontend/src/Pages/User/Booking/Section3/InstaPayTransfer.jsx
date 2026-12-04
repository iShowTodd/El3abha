import Button from "../../../../Components/Button.jsx";

export default function InstaPayTransfer({ paymentInfo, deposit, copiedKey, onCopy }) {
  const transferRows = [
    {
      key: "address",
      label: "InstaPay payment address",
      value: paymentInfo.instapayAddress,
      copyable: true,
    },
    {
      key: "recipient",
      label: "Recipient name",
      value: paymentInfo.recipientName,
      copyable: false,
    },
  ];

  return (
    <div className="rounded-[16px] border border-[#E2E8F0] p-[20px]">
      <h3 className="text-[16px] font-bold text-[#17243B]">
        1. Transfer with InstaPay
      </h3>
      <p className="mt-[8px] text-[14px] text-[#64748B]">
        Open InstaPay and send the exact amount to the payment address below.
      </p>

      <div className="mt-[16px] flex flex-col gap-[8px] rounded-[12px] bg-[#EFF6FF] p-[16px] sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[13px] text-[#64748B]">Amount to transfer</p>
          <p className="mt-[4px] text-[28px] font-bold text-[#2563EB]">
            EGP {deposit.toFixed(2)}
          </p>
        </div>
      </div>

      <div className="mt-[16px] flex flex-col gap-[16px]">
        {transferRows.map((r) => (
          <div key={r.key} className="flex items-center justify-between gap-[12px]">
            <div className="min-w-0">
              <p className="text-[12px] text-[#64748B]">{r.label}</p>
              <p className="mt-[2px] break-words text-[15px] font-semibold text-[#17243B]">
                {r.value}
              </p>
            </div>
            {r.copyable && (
              <Button
                type="button"
                title={copiedKey === r.key ? "Copied" : "Copy"}
                onClick={() => onCopy(r.key, r.value)}
                others="h-[40px] w-[84px] shrink-0 justify-center rounded-[10px] border border-[#E2E8F0] bg-white text-[14px] font-bold text-[#2563EB] hover:bg-[#EFF6FF]"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
