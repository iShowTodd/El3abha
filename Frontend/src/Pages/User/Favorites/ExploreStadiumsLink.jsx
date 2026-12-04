import { useNavigate } from "react-router-dom";
import Button from "../../../Components/Button.jsx";

export default function ExploreStadiumsLink() {
  const navigate = useNavigate();

  return (
    <Button
      title="Explore stadiums"
      onClick={() => navigate("/stadiums")}
      others="mx-auto w-full max-w-[560px] h-[46px] bg-[#2563EB] text-white text-[16px] sm:text-[17px] font-bold rounded-[12px] justify-center hover:opacity-90 transition-opacity"
    />
  );
}
