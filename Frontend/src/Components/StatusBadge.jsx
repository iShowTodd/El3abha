const STATUS_STYLES = {
  pending: {
    label: "Pending",
    rowLabel: "Pending",
    badge: "bg-[#FEF3C7] text-[#D99A00]",
    pill: "bg-[#FFFBEB] text-[#B7791F] border-[#FDE68A]",
  },
  confirmed: {
    label: "Confirmed",
    rowLabel: "Upcoming",
    badge: "bg-[#E8F7EF] text-[#15803D]",
    pill: "bg-[#EEF4FF] text-[#2563EB] border-[#C9DBFB]",
  },
  upcoming: {
    label: "Upcoming",
    rowLabel: "Upcoming",
    badge: "bg-[#E8F7EF] text-[#15803D]",
    pill: "bg-[#EEF4FF] text-[#2563EB] border-[#D6E4FF]",
  },
  rejected: {
    label: "Rejected",
    rowLabel: "Rejected",
    badge: "bg-[#FCE8EA] text-[#C0353F]",
    pill: "bg-[#FEF2F2] text-[#C0353F] border-[#FBD0D4]",
  },
  completed: {
    label: "Completed",
    rowLabel: "Completed",
    badge: "bg-[#E8F7EF] text-[#15803D]",
    pill: "bg-[#ECFDF3] text-[#15803D] border-[#CDEFD9]",
  },
  cancelled: {
    label: "Cancelled",
    rowLabel: "Cancelled",
    badge: "bg-[#F1F5F9] text-[#64748B]",
    pill: "bg-[#F8FAFC] text-[#64748B] border-[#E2E8F0]",
  },
};

export default function StatusBadge({ status, variant = "pill" }) {
  const s = STATUS_STYLES[status] ?? STATUS_STYLES.cancelled;
  if (variant === "badge") {
    return (
      <span
        className={`inline-flex h-[28px] items-center rounded-full px-[12px] text-[13px] font-bold ${s.badge}`}
      >
        {s.label}
      </span>
    );
  }
  return (
    <span
      className={`inline-flex h-[32px] items-center rounded-full border px-[16px] text-[14px] font-medium ${s.pill}`}
    >
      {s.rowLabel}
    </span>
  );
}
