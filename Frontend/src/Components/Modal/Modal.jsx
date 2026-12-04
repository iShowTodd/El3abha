import { useEffect } from "react";

export default function Modal({ open, onClose, labelledBy, variant = "center", maxWidth = "max-w-[500px]", className = "", children }) {
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const isSheet = variant === "sheet";

  return (
    <div
      className={`fixed inset-0 z-[100] flex justify-center bg-[#091226]/60 ${
        isSheet ? "items-end sm:items-center sm:p-[24px]" : "items-center px-[16px]"
      }`}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        className={`w-full ${maxWidth} bg-white shadow-xl p-[24px] sm:p-[28px] ${
          isSheet
            ? "rounded-t-[24px] sm:rounded-[24px] max-h-[100vh] overflow-y-auto"
            : "rounded-[20px]"
        } ${className}`}
      >
        {isSheet && (
          <div className="sm:hidden mx-auto mb-[16px] h-[4px] w-[44px] rounded-full bg-[#E2E8F0]" />
        )}
        {children}
      </div>
    </div>
  );
}