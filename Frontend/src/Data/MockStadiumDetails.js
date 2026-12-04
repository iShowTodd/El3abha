import { mockStadiums, getMockBookedHours } from "./MockStadiums.js";

const defaults = {
  address: "South 90th Street, New Cairo · Near the sports district",
  description:
    "A premium 5-a-side football pitch with quality artificial turf, bright floodlights and a welcoming atmosphere. Perfect for friendly games, weekly leagues and your after-work match.",
  openFrom: 9, 
  openTo: 24, 
  depositPercent: 20, 
  lat: 30.0074,
  lng: 31.4913,
};

const makeBreakdown = (total) => {
  const five = Math.round(total * 0.774);
  const four = Math.round(total * 0.16);
  const three = Math.round(total * 0.04);
  const two = Math.round(total * 0.016);
  const one = Math.max(0, total - five - four - three - two);
  return { 5: five, 4: four, 3: three, 2: two, 1: one };
};

const overrides = {
};

const toInstapayAddress = (name) =>
  `${name.toLowerCase().replace(/[^a-z0-9]/g, "")}@instapay`;

export const mockStadiumDetails = Object.fromEntries(
  mockStadiums.map((s) => [
    s.id,
    {
      ...s,
      ...defaults,
      instapayAddress: toInstapayAddress(s.name),
      images: Array(5).fill(s.image),
      ratingBreakdown: makeBreakdown(s.reviews),
      ...overrides[s.id],
    },
  ]),
);

export const mockReviews = [
  { id: 1, userName: "Youssef Ali", date: "2026-10-08", rating: 5, comment: "Great turf and excellent lighting. Everything was ready for our game. Definitely coming back." },
  { id: 2, userName: "Omar Hassan", date: "2026-10-02", rating: 5, comment: "Clean changing rooms and friendly staff. Easy to book and easy to find." },
  { id: 3, userName: "Mariam Adel", date: "2026-09-27", rating: 4, comment: "Nice pitch, parking was a bit tight on Friday evening but the game was great." },
  { id: 4, userName: "Karim Samir", date: "2026-09-20", rating: 5, comment: "Best pitch in the area. The grass is in perfect condition." },
  { id: 5, userName: "Nour Tarek", date: "2026-09-14", rating: 4, comment: "Good lighting and a welcoming place. Would love a cafe on site." },
  { id: 6, userName: "Ahmed Fathy", date: "2026-09-09", rating: 5, comment: "We play here every week with friends. Never disappointed." },
  { id: 7, userName: "Salma Ibrahim", date: "2026-09-01", rating: 3, comment: "Good pitch but a little crowded on weekends." },
  { id: 8, userName: "Hany Mostafa", date: "2026-08-25", rating: 5, comment: "Perfect for after-work games. Highly recommended." },
];

export { getMockBookedHours };
