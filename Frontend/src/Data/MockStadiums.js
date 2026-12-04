import stadiumImage from "../assets/images/staduim.png";
import basketballImage from "../assets/images/basketball.png";
import padelImage from "../assets/images/padel.png";
import { buildAvailableSlots, todayISO } from "../utils/bookingUtils.js";

export const PRICE_MIN = 200;
export const PRICE_MAX = 1000;
export const PRICE_STEP = 50;

export const sportsList = ["Football", "Padel", "Basketball", "Tennis"];
export const facilitiesList = [
  "Parking",
  "Changing Rooms",
  "Lighting",
  "Cafe",
  "Showers",
];

const stadium = (
  id,
  name,
  sport,
  city,
  area,
  price,
  rating,
  reviews,
  facilities,
  image = stadiumImage,
) => ({
  id,
  name,
  sport,
  city,
  area,
  price,
  rating,
  reviews,
  facilities,
  image,
});

export const mockStadiums = [
  stadium(1, "Cairo Kickoff Arena", "Football", "Cairo", "Nasr City", 350, 2, 124, ["Parking", "Changing Rooms", "Lighting", "Cafe"]),
  stadium(2, "Smash Padel Club", "Padel", "Cairo", "New Cairo", 400, 2, 98, ["Parking", "Changing Rooms", "Lighting"], padelImage),
  stadium(3, "Golden Goal Pitch", "Football", "Giza", "Dokki", 300, 4.6, 87, ["Parking", "Lighting", "Cafe"]),
  stadium(4, "Hoops Court", "Basketball", "Cairo", "Maadi", 250, 4.5, 76, ["Changing Rooms", "Lighting"], basketballImage),
  stadium(5, "Ace Tennis Center", "Tennis", "Giza", "Mohandessin", 300, 4.7, 109, ["Parking", "Changing Rooms", "Showers"]),
  stadium(6, "Alex Corniche Pitch", "Football", "Alexandria", "Smouha", 320, 4.6, 81, ["Parking", "Lighting", "Cafe"]),
  stadium(7, "Smouha Padel Hub", "Padel", "Alexandria", "Smouha", 380, 4.8, 116, ["Parking", "Changing Rooms", "Lighting"], padelImage),
  stadium(8, "Zayed Sports Hub", "Tennis", "Giza", "Sheikh Zayed", 300, 4.4, 63, ["Parking", "Changing Rooms", "Cafe"]),
  stadium(9, "Obour Arena", "Football", "Qalyubia", "Obour", 280, 4.3, 54, ["Parking", "Lighting"]),
  stadium(10, "Tanta United Field", "Football", "Gharbia", "Tanta", 220, 4.2, 48, ["Changing Rooms", "Lighting"]),
  stadium(11, "Hurghada Pro Court", "Basketball", "Red Sea", "Hurghada", 450, 4.9, 132, ["Parking", "Changing Rooms", "Lighting", "Cafe"], basketballImage),
  stadium(12, "Dahab Beach Padel", "Padel", "South Sinai", "Dahab", 500, 4.8, 95, ["Parking", "Cafe", "Showers"], padelImage),
  stadium(13, "Cairo Kickoff Arena", "Football", "Cairo", "Nasr City", 350, 4.8, 124, ["Parking", "Changing Rooms", "Lighting", "Cafe"]),
  stadium(14, "Smash Padel Club", "Padel", "Cairo", "New Cairo", 400, 4.7, 98, ["Parking", "Changing Rooms", "Lighting"], padelImage),
  stadium(15, "Golden Goal Pitch", "Football", "Giza", "Dokki", 300, 4.6, 87, ["Parking", "Lighting", "Cafe"]),
  stadium(16, "Hoops Court", "Basketball", "Cairo", "Maadi", 250, 4.5, 76, ["Changing Rooms", "Lighting"], basketballImage),
  stadium(17, "Ace Tennis Center", "Tennis", "Giza", "Mohandessin", 300, 4.7, 109, ["Parking", "Changing Rooms", "Showers"]),
  stadium(18, "Alex Corniche Pitch", "Football", "Alexandria", "Smouha", 320, 4.6, 81, ["Parking", "Lighting", "Cafe"]),
  stadium(19, "Smouha Padel Hub", "Padel", "Alexandria", "Smouha", 380, 4.8, 116, ["Parking", "Changing Rooms", "Lighting"], padelImage),
  stadium(20, "Zayed Sports Hub", "Tennis", "Giza", "Sheikh Zayed", 300, 4.4, 63, ["Parking", "Changing Rooms", "Cafe"]),
  stadium(21, "Obour Arena", "Football", "Qalyubia", "Obour", 280, 4.3, 54, ["Parking", "Lighting"]),
  stadium(22, "Tanta United Field", "Football", "Gharbia", "Tanta", 220, 4.2, 48, ["Changing Rooms", "Lighting"]),
  stadium(23, "Hurghada Pro Court", "Basketball", "Red Sea", "Hurghada", 450, 4.9, 132, ["Parking", "Changing Rooms", "Lighting", "Cafe"], basketballImage),
  stadium(24, "Dahab Beach Padel", "Padel", "South Sinai", "Dahab", 500, 4.8, 95, ["Parking", "Cafe", "Showers"], padelImage),
];

export const mockFavoriteIds = [1, 4, 7];
export const mockFavorites = mockStadiums;

export const getMockBookedHours = (stadiumId, date) => {
  if (!date) return [];
  const day = Number(date.slice(-2));
  if (Number.isNaN(day)) return [];

  const hours = [];
  const isFullyBooked = (Number(stadiumId) + day) % 7 === 0;
  for (let h = 9; h < 24; h++) {
    if (isFullyBooked || (h + Number(stadiumId) + day) % 4 === 0) {
      hours.push(h);
    }
  }
  return hours;
};

export const isStadiumAvailable = (stadiumId, date) => {
  if (!date) return true;
  if (date < todayISO()) return false;
  const bookedHours = getMockBookedHours(stadiumId, date);
  return buildAvailableSlots(9, 24, bookedHours, date).length > 0;
};
