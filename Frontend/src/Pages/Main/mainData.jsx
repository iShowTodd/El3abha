import searchIcon from "../../assets/icons/search.svg";
import calendarIcon from "../../assets/icons/blue-calendar.svg";
import checkIcon from "../../assets/icons/circle-check.svg";

export const guestHeroContent = {
  primaryAction: { label: "Explore Stadiums", to: "/stadiums" },
  subtitle:
    "Book football pitches, basketball courts and padel clubs across Egypt. Pick a time, grab your friends, and play.",
  secondaryAction: { label: "Sign Up", to: "/signup" },
};

export const steps = [
  {
    icon: searchIcon,
    title: "Find your stadium",
    text: "Compare verified venues, real reviews and transparent hourly prices.",
  },
  {
    icon: calendarIcon,
    title: "Choose your moment",
    text: "Pick an available slot that works for you and your team.",
  },
  {
    icon: checkIcon,
    title: "Book. Show up. Play.",
    text: "Pay securely, get instant confirmation, and enjoy the game.",
  },
];

export const audiences = [
  {
    variant: "outline",
    title: "Your game. Your court.",
    text: "Find a court near you, pick a time and book in seconds. Join matches and play with people around you.",
    cta: { label: "Find a Court", to: "/stadiums" },
    note: "Nearby courts · Easy booking · Players like you",
  },
  {
    variant: "filled",
    title: "Your stadium. More players.",
    text: "Turn empty hours into full courts. Reach local players and manage every booking in one place.",
    cta: {
      label: "Become a Stadium Owner",
      to: "/role",
      state: { role: "owner" },
    },
    note: "Simple tools · Clear earnings · Local support",
  },
];