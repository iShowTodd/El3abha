import { useState } from "react";
import useStadiums from "../../Hooks/UseStadiums.jsx";
import heroImage from "../../assets/images/contact.png";
import SignInPrompt from "../../Components/Modal/SignInPrompt.jsx";
import FeaturedStadiums from "../../Components/FeaturedStadiums.jsx";
import HomeHero from "../User/Home/HomeHero.jsx";
import HowItWorks from "./HowItWorks.jsx";
import AudienceSection from "./AudienceSection.jsx";
import { guestHeroContent } from "./mainData.jsx";

const Accent = ({ children }) => <span className="text-[#2563EB]">{children}</span>;

export default function GuestHome() {
  const { stadiums, loading } = useStadiums();
  const [promptMessage, setPromptMessage] = useState(null);

  const handleGuestFavoritePrompt = () => {
    setPromptMessage("Sign in to save stadiums to your favorites.");
  };

  return (
    <main className="w-full bg-white">
      <HomeHero
        image={heroImage}
        title={
          <>
            Less planning.
            <br />
            <Accent>More playing.</Accent>
          </>
        }
        subtitle={guestHeroContent.subtitle}
        primaryAction={guestHeroContent.primaryAction}
        secondaryAction={guestHeroContent.secondaryAction}
      />

      <FeaturedStadiums
        stadiums={stadiums}
        loading={loading}
        onGuestFavorite={handleGuestFavoritePrompt}
      />

      <div className="bg-[#F5F7FB]">
        <HowItWorks />
        <AudienceSection />
      </div>

      <SignInPrompt
        open={promptMessage !== null}
        message={promptMessage}
        onClose={() => setPromptMessage(null)}
      />
    </main>
  );
}