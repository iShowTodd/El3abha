import instagramIcon from "../../assets/icons/insta.svg";
import facebookIcon from "../../assets/icons/facebook.svg";
import xIcon from "../../assets/icons/teitter.svg";

export const exploreLinks = [
  { to: "/stadiums", label: "Explore stadiums" },
  { to: "/stadiums?sport=Football", label: "Football" },
  { to: "/stadiums?sport=Basketball", label: "Basketball" },
  { to: "/stadiums?sport=Padel", label: "Padel" },
];

export const supportLinks = [
  { to: "/contact_us", label: "About us" },
  { to: "/contact_us", label: "Contact us" },
  { to: "/contact_us", label: "Privacy & policy" },
  { to: "/contact_us", label: "Help center" },
];

export const contact = {
  email: "Support@gmail.com",
  phone: "01023456789",
};

export const socials = [
  { icon: instagramIcon, href: "https://instagram.com", label: "Instagram" },
  { icon: facebookIcon, href: "https://facebook.com", label: "Facebook" },
  { icon: xIcon, href: "https://x.com", label: "X" },
];
