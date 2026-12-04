import useStadiums from "../../../Hooks/UseStadiums.jsx";
import { useAuth } from "../../../Context/Auth/AuthContext.js";
import { getFirstName } from "../../../utils/bookingUtils.js";
import heroImage from "../../../assets/images/contact.png";
import FeaturedStadiums from "../../../Components/FeaturedStadiums.jsx";
import { userHeroContent } from "./homeData.jsx";
import HomeHero from "./HomeHero.jsx";
import BrowseBySport from "./BrowseBySport.jsx";

const Accent = ({ children }) => <span className="text-[#2563EB]">{children}</span>;

export default function Home() {
  const { user } = useAuth();
  const { stadiums, loading } = useStadiums();

  return (
    <main className="w-full bg-white">
      <HomeHero
        image={heroImage}
        title={
          <>
            Welcome, {getFirstName(user?.name)}.
            <br />
            Let’s get you <Accent>on the pitch.</Accent>
          </>
        }
        subtitle={userHeroContent.subtitle}
        primaryAction={userHeroContent.primaryAction}
        secondaryAction={userHeroContent.secondaryAction}
      />

      <BrowseBySport stadiums={stadiums} />
      <FeaturedStadiums stadiums={stadiums} loading={loading} />
    </main>
  );
}