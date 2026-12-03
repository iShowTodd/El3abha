const AppError = require("../utils/apperr");
const { sendSuccess } = require("../utils/apiResponse");
const { isUniqueViolation } = require("../utils/isUniqueViolation");
const db = require("../prismaClient");

const Venue = db.orm.public.Venue;
const Favorite = db.orm.public.Favorite;

// One stadium card on the Favorites page
function venueCard(venue) {
  return {
    id: venue.id,
    name: venue.name,
    sportCategory: venue.sportCategory,
    city: venue.city,
    neighborhood: venue.neighborhood,
    hourlyPrice: venue.hourlyPrice,
    imageUrl: venue.photos?.[0]?.imageUrl || null,
    isFavorite: true, // the filled heart
  };
}

// Only show venues that players can still book
function isVisible(venue) {
  return venue.status === "approved" && venue.isActive;
}

// ---------------------------------------------------------------
// GET /favorites?sport=football
// Favorites page: tab counts + the stadium cards
// ---------------------------------------------------------------
exports.getMyFavorites = async (req, res) => {
  const favorites = await Favorite.where({ userId: req.user.id })
    .include("venue", (venue) => venue.include("photos"))
    .orderBy((f) => f.createdAt.desc())
    .all();

  const venues = favorites.map((f) => f.venue).filter(isVisible);

  // numbers in the tabs: All favorites (4), Football (2) ...
  const counts = { all: venues.length };
  for (const venue of venues) {
    counts[venue.sportCategory] = (counts[venue.sportCategory] || 0) + 1;
  }

  const { sport } = req.query;
  const list = sport ? venues.filter((v) => v.sportCategory === sport) : venues;

  return sendSuccess(
    res,
    { counts, favorites: list.map(venueCard) },
    "favorites fetched",
  );
};

// ---------------------------------------------------------------
// POST /favorites/:venueId
// Heart button: add to favorites
// ---------------------------------------------------------------
exports.addFavorite = async (req, res) => {
  const venueId = Number(req.params.venueId);

  const venue = await Venue.whereUnique({ id: venueId }).first();
  if (!venue || !isVisible(venue)) throw new AppError("Venue not found", 404);

  try {
    await Favorite.create({ userId: req.user.id, venueId });
  } catch (error) {
    if (isUniqueViolation(error)) {
      throw new AppError("Venue is already in your favorites", 409);
    }
    throw error;
  }

  return sendSuccess(res, { venueId, isFavorite: true }, "added to favorites", 201);
};

// ---------------------------------------------------------------
// DELETE /favorites/:venueId
// Heart button: remove from favorites
// ---------------------------------------------------------------
exports.removeFavorite = async (req, res) => {
  const venueId = Number(req.params.venueId);

  const favorite = await Favorite.where({ userId: req.user.id, venueId }).first();
  if (!favorite) throw new AppError("Venue is not in your favorites", 404);

  await Favorite.whereUnique({ id: favorite.id }).delete();

  return sendSuccess(res, { venueId, isFavorite: false }, "removed from favorites");
};
