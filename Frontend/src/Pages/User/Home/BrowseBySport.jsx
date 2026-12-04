import { Link, useNavigate } from "react-router-dom";
import Header from "../../../Components/Header.jsx";
import { sportCards } from "./homeData.jsx";

function SportCard({ sport, description, image }) {
  return (
    <Link
      to={`/stadiums?sport=${encodeURIComponent(sport)}`}
      className="group relative block h-[180px] sm:h-[214px] overflow-hidden rounded-[24px] bg-[#0F1B33]"
    >
      {image && (
        <img
          className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-105"
          alt=""
          src={image}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#091226]/85 via-[#091226]/15 to-transparent" />

      <div className="absolute bottom-0 left-0 p-[20px] text-white">
        <h3 className="text-[22px] sm:text-[24px] font-bold leading-[1.1]">{sport}</h3>
        <p className="mt-[4px] text-[13px] text-[#E2E8F0]">{description}</p>
      </div>
    </Link>
  );
}

export default function BrowseBySport({ stadiums }) {
  const navigate = useNavigate();

  return (
    <section className="px-[16px] sm:px-[24px] lg:px-[32px] py-[40px] sm:py-[56px]">
      <div className="mb-[24px]">
        <Header
          as="h2"
          title="Browse by sport"
          subtitle="Choose your game and explore nearby courts."
          button={{ title: "View all", onClick: () => navigate("/stadiums") }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-[20px]">
        {sportCards.map((c) => (
          <SportCard
            key={c.sport}
            {...c}
            image={stadiums.find((s) => s.sport === c.sport)?.image}
          />
        ))}
      </div>
    </section>
  );
}
