const { META, ok, fail, authErrors, bearer, pathId, q, pageParams, sortParam, listQueryErrors, jsonBody } = require("../helpers");
const ex = require("../examples");

const tags = ["Reviews"];
const venueId = pathId("venueId", "Venue id");

module.exports = {
  "/reviews/venue/{venueId}": {
    get: {
      tags,
      summary: "Reviews of a stadium (public)",
      description: "`rating` and `reviewsCount` are computed from all reviews, not only this page.",
      security: [],
      parameters: [
        venueId,
        q("rating", "Exact stars. Also rating[gte] / rating[lte]", { type: "integer", minimum: 1, maximum: 5 }),
        sortParam(["createdAt", "rating"], "-createdAt"),
        ...pageParams,
      ],
      responses: {
        200: ok("Reviews", "reviews fetched", {
          rating: 4.8,
          reviewsCount: 124,
          reviews: [
            {
              id: 5,
              rating: 5,
              comment: "Great pitch, the lights are perfect at night.",
              createdAt: "2026-12-01T20:00:00.000Z",
              user: { id: 12, name: "Omar Gamal" },
            },
          ],
        }, META),
        400: fail("Bad query", { badId: "Invalid venueId", ...listQueryErrors(["createdAt", "rating"]) }),
        404: fail("No such venue", "Venue not found"),
      },
    },
    post: {
      tags,
      summary: "Write or update my review (player)",
      description:
        "Only after a confirmed booking on a past day. One review per venue: posting again updates it (200).",
      security: bearer,
      parameters: [venueId],
      requestBody: jsonBody(
        {
          type: "object",
          required: ["rating"],
          properties: {
            rating: { type: "integer", minimum: 1, maximum: 5 },
            comment: { type: "string", maxLength: 500 },
          },
        },
        { rating: 5, comment: "Great pitch, the lights are perfect at night." },
      ),
      responses: {
        201: ok("Review added", "review added", { review: ex.review }),
        200: ok("Existing review updated", "review updated", { review: ex.review }),
        400: fail("Validation error", {
          badId: "Invalid venueId",
          rating: "rating must be a whole number from 1 to 5",
          comment: "comment must be 500 characters or less",
        }),
        ...authErrors({ extra403: { notPlayed: "You can only review a venue after playing there" } }),
        404: fail("No such venue", "Venue not found"),
      },
    },
    delete: {
      tags,
      summary: "Delete my review (player)",
      security: bearer,
      parameters: [venueId],
      responses: {
        200: ok("Deleted", "review deleted", { venueId: 3 }),
        400: fail("Bad id", "Invalid venueId"),
        ...authErrors(),
        404: fail("No review", "You have not reviewed this venue"),
      },
    },
  },
};
