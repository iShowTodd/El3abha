import { useNavigate, useLocation } from "react-router-dom";
import lock from "../../assets/icons/lock.svg";
import Modal from "./Modal.jsx";
import Button from "../Button.jsx";

export default function SignInPrompt({ open, onClose, title = "Sign in first", message }) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy="signin-title"
      maxWidth="max-w-[400px]"
      className="text-center"
    >
      <div className="mx-auto mb-[16px] flex size-[56px] items-center justify-center rounded-full bg-[#EEF4FF]">
        <img className="size-[26px] object-contain" alt="" src={lock} />
      </div>

      <h2 id="signin-title" className="text-[22px] font-bold text-[#17243B]">
        {title}
      </h2>
      <p className="mt-[8px] text-[15px] leading-[1.5] text-[#64748B]">
        {message}
      </p>

      <div className="mt-[24px] flex flex-col gap-[10px]">
        <Button
          autoFocus
          title="Sign in"
          onClick={() => {
            onClose();
            navigate("/login", { state: { from: location.pathname } });
          }}
          others="h-[48px] justify-center rounded-[12px] bg-[#2563EB] text-[15px] font-bold text-white transition-colors hover:bg-[#1D4ED8]"
        />
        <Button
          title="Maybe later"
          onClick={onClose}
          others="h-[48px] justify-center rounded-[12px] border-2 border-[#E2E8F0] text-[15px] font-bold text-[#64748B] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
        />
      </div>
    </Modal>
  );
}
