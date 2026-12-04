import { useCallback, useRef, useState } from "react";
import { AlertContext } from "./AlertContext.js";
import Button from "../../Components/Button.jsx";
import closeIcon from "../../assets/icons/close.png";
import checkIcon from "../../assets/icons/check.svg";

const ALERT_DURATION = 3500;

const variantStyles = {
  success: "border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D]",
  error: "border-[#FBD0D4] bg-[#FEF2F2] text-[#C0353F]",
  info: "border-[#C9DBFB] bg-[#EEF4FF] text-[#2563EB]",
};

export function AlertProvider({ children }) {
  const [alerts, setAlerts] = useState([]);
  const timersRef = useRef({});
  const counterRef = useRef(0);

  const dismissAlert = useCallback((id) => {
    if (timersRef.current[id]) {
      clearTimeout(timersRef.current[id]);
      delete timersRef.current[id];
    }
    setAlerts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showAlert = useCallback(
    (message, type = "info") => {
      counterRef.current += 1;
      const id = `alert-${counterRef.current}`;
      setAlerts((prev) => [...prev, { id, message, type }]);
      timersRef.current[id] = setTimeout(
        () => dismissAlert(id),
        ALERT_DURATION,
      );
    },
    [dismissAlert],
  );

  return (
    <AlertContext.Provider value={{ showAlert }}>
      {children}
      {alerts.length > 0 && (
        <div
          aria-live="polite"
          className="fixed bottom-[20px] right-[16px] sm:right-[24px] z-[120] flex flex-col gap-[10px] max-w-[360px] w-[calc(100%-32px)] sm:w-auto pointer-events-none"
        >
          {alerts.map((item) => (
            <div
              key={item.id}
              role="status"
              className={`pointer-events-auto flex items-center justify-between gap-[12px] rounded-[14px] border px-[16px] py-[12px] shadow-lg text-[14px] font-semibold ${
                variantStyles[item.type] ?? variantStyles.info
              }`}
            >
              <div className="flex items-center gap-[10px] min-w-0">
                {item.type === "success" && (
                  <img src={checkIcon} alt="" className="size-[16px] shrink-0" />
                )}
                <span className="break-words">{item.message}</span>
              </div>
              <Button
                type="button"
                onClick={() => dismissAlert(item.id)}
                aria-label="Close notification"
                className="shrink-0 opacity-70 hover:opacity-100 transition-opacity"
                title={<img src={closeIcon} alt="" className="size-[12px]" />}
              />
            </div>
          ))}
        </div>
      )}
    </AlertContext.Provider>
  );
}
