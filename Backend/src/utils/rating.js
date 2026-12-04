// Average rating of a venue, e.g. { rating: 4.8, reviewsCount: 124 }
// The venue must be loaded with .include("reviews")
function getRating(venue) {
  const reviews = venue.reviews || [];
  if (reviews.length === 0) return { rating: null, reviewsCount: 0 };

  const sum = reviews.reduce((total, review) => total + review.rating, 0);
  return {
    rating: Math.round((sum / reviews.length) * 10) / 10, // one decimal
    reviewsCount: reviews.length,
  };
}

module.exports = { getRating };
