import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBookings } from "../../../Context/Booking/BookingContext.js";
import { useAlert } from "../../../Context/Alert/AlertContext.js";
import useCancelBooking from "../../../Hooks/useCancelBooking.jsx";
import useSignOut from "../../../Hooks/useSignOut.jsx";
import {
  copyUser,
  deleteAccount,
  saveProfilePhoto,
} from "../../../services/profileService.js";

const sections = [
  { id: "personal-information", label: "Personal information" },
  { id: "change-password", label: "Change password" },
  { id: "games-played", label: "Games played" },
];

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function useProfileLogic({ authUser, updateAuthUser }) {
  const navigate = useNavigate();
  const signOut = useSignOut();
  const { bookings } = useBookings();
  const { showAlert } = useAlert();
  const cancel = useCancelBooking();

  const [user, setUser] = useState(() => copyUser(authUser));
  const [activeSection, setActiveSection] = useState(sections[0].id);

  function updateUser(updatedUser) {
    setUser(updatedUser);
    updateAuthUser(updatedUser);
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  function scrollToSection(sectionId) {
    setActiveSection(sectionId);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function handleSignOut() {
    showAlert("Signed out successfully.", "info");
    signOut();
  }

  async function handlePickPhoto(file) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      showAlert("Please choose an image file.", "error");
      return;
    }
    try {
      const photoDataUrl = await readFileAsDataUrl(file);
      const updatedUser = await saveProfilePhoto(user.id, photoDataUrl);
      updateUser(updatedUser);
      showAlert("Profile photo updated!", "success");
    } catch {
      showAlert("Couldn't update photo. Try again.", "error");
    }
  }

  async function handleDeleteAccount(password) {
    await deleteAccount(user.id, password);
    showAlert("Account deleted.", "info");
    signOut();
  }

  return {
    user,
    updateUser,
    bookings,
    sections,
    activeSection,
    scrollToSection,
    handleSignOut,
    handlePickPhoto,
    goHelp: () => navigate("/contact_us"),
    handleDeleteAccount,
    ...cancel,
  };
}