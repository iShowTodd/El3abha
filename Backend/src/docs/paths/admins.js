const { META, ok, fail, authErrors, bearer, pathId, q, pageParams, sortParam, listQueryErrors } = require("../helpers");
const ex = require("../examples");
const venues = require("./venues");
const bookings = require("./bookings");

const tags = ["Admin dashboard"];
const auth = authErrors();
const userId = pathId("id", "User id");

const paging400 = {
  page: "page must be a positive number",
  limit: "limit must be between 1 and 50",
};

module.exports = {
  "/admins/overview": {
    get: {
      tags,
      summary: "Overview page",
      security: bearer,
      responses: {
        200: ok("Cards, activity chart and recent activity", "overview fetched", {
          cards: {
            activePlayers: { total: 820, joinedThisMonth: 40, growthPercent: 5.1 },
            owners: { total: 52, joinedThisMonth: 3 },
            stadiums: { approved: 48, awaitingReview: 8 },
            bookingsThisMonth: { month: "2026-12", total: 310, changePercent: -4.2 },
          },
          bookingActivity: {
            month: "2026-12",
            currency: "EGP",
            grossBookingValue: 186000,
            daily: { "2026-12-01": 12000, "2026-12-02": 9600 },
          },
          actionRequired: { stadiumApprovals: 8 },
          recentActivity: [
            {
              type: "stadium_submitted",
              id: 3,
              title: "Stadium submitted",
              name: "Ahmed Hassan",
              detail: "Greenfield Arena",
              status: "pending",
              createdAt: "2026-12-03T13:42:00.000Z",
            },
            {
              type: "booking",
              id: 41,
              title: "Booking #41",
              name: "Omar Gamal",
              detail: "Greenfield Arena",
              status: "pending",
              createdAt: "2026-12-03T10:15:00.000Z",
            },
          ],
        }),
        ...auth,
      },
    },
  },

  "/admins/users": {
    get: {
      tags,
      summary: "Users & owners page",
      description: "Admins are not listed.",
      security: bearer,
      parameters: [
        q("tab", "The tab", { type: "string", enum: ["all", "players", "owners", "suspended"] }),
        q("search", "Name, email, id or account code (O-0086)", { type: "string" }),
        q("from", "Joined on or after, YYYY-MM-DD", { type: "string", format: "date" }),
        q("to", "Joined on or before, YYYY-MM-DD", { type: "string", format: "date" }),
        sortParam(["name", "email", "joinedAt"], "-joinedAt"),
        ...pageParams,
      ],
      responses: {
        200: ok("Accounts", "accounts fetched", {
          counts: { all: 872, players: 820, owners: 52, suspended: 3 },
          users: [ex.userRow],
        }, META),
        400: fail("Bad query", {
          tab: "tab must be all, players, owners or suspended",
          from: "from must be YYYY-MM-DD",
          ...paging400,
          ...listQueryErrors(["name", "email", "joinedAt"]),
        }),
        ...auth,
      },
    },
  },

  "/admins/users/{id}/suspend": {
    patch: {
      tags,
      summary: "Suspend an account",
      description: "A suspended owner's stadiums are paused too.",
      security: bearer,
      parameters: [userId],
      responses: {
        200: ok("Suspended", "account suspended", { user: { ...ex.userRow, status: "suspended" } }),
        400: fail("Bad id", "Invalid user id"),
        ...authErrors({ extra403: { admin: "Admin accounts can't be suspended" } }),
        404: fail("No such account", "Account not found"),
        409: fail("Already suspended", "Account is already suspended"),
      },
    },
  },

  "/admins/users/{id}/restore": {
    patch: {
      tags,
      summary: "Restore a suspended account",
      description: "An owner's stadiums stay paused until the owner resumes them.",
      security: bearer,
      parameters: [userId],
      responses: {
        200: ok("Restored", "account restored", { user: ex.userRow }),
        400: fail("Bad id", "Invalid user id"),
        ...auth,
        404: fail("No such account", "Account not found"),
        409: fail("Not suspended", "Account is not suspended"),
      },
    },
  },

  "/admins/venues": {
    get: {
      tags,
      summary: "Stadium approvals page",
      security: bearer,
      parameters: [
        q("status", "The tab (default: pending)", { type: "string", enum: ["pending", "approved", "rejected"], default: "pending" }),
        q("search", "Stadium name or owner name", { type: "string" }),
        q("sportCategory", "Sport", { type: "string" }),
        q("city", "City contains", { type: "string" }),
        q("hourlyPrice[gte]", "Min price", { type: "number" }),
        sortParam(["name", "hourlyPrice", "createdAt"], "-createdAt"),
        ...pageParams,
      ],
      responses: {
        200: ok("Stadiums", "venues fetched", {
          counts: { pending: 8, approved: 48, rejected: 4 },
          venues: [
            {
              id: 3,
              name: "Greenfield Arena",
              sportCategory: "football",
              hourlyPrice: 600,
              city: "Cairo",
              neighborhood: "Nasr City",
              status: "pending",
              isActive: true,
              rejectionReason: null,
              createdAt: "2026-11-20T14:35:00.000Z",
              owner: { id: 86, name: "Ahmed Hassan" },
            },
          ],
        }, META),
        400: fail("Bad query", {
          status: "status must be pending, approved or rejected",
          ...paging400,
          ...listQueryErrors(["name", "hourlyPrice", "createdAt"]),
        }),
        ...auth,
      },
    },
  },

  "/admins/venues/{id}": {
    get: {
      tags,
      summary: "Review card of one stadium",
      description: "Any status. All details, photos, owner and rating.",
      security: bearer,
      parameters: [pathId("id", "Venue id")],
      responses: {
        200: ok("The stadium", "venue fetched", {
          venue: { ...ex.venue, status: "pending", photos: [ex.photo], rating: null, reviewsCount: 0, owner: ex.userRow },
        }),
        400: fail("Bad id", "Invalid venue ID"),
        ...auth,
        404: fail("No such venue", "Venue not found"),
      },
    },
  },

  "/admins/venues/{id}/approve": { patch: venues.ops.approveVenue(tags) },
  "/admins/venues/{id}/reject": { patch: venues.ops.rejectVenue(tags) },

  "/admins/bookings": {
    get: {
      tags,
      summary: "Bookings page",
      description: "`upcoming` is the \"Confirmed\" tab: confirmed and not played yet.",
      security: bearer,
      parameters: [
        q("status", "The tab", { type: "string", enum: ["all", "pending", "upcoming", "completed", "cancelled", "rejected"] }),
        q("search", "Booking id, player, stadium or owner name", { type: "string" }),
        q("from", "First game day (default: first day of this month)", { type: "string", format: "date" }),
        q("to", "Last game day (default: last day of this month)", { type: "string", format: "date" }),
        q("totalPrice[gte]", "Min price", { type: "number" }),
        q("venue.city", "City contains", { type: "string" }),
        sortParam(["date", "totalPrice", "id"], "-date"),
        ...pageParams,
      ],
      responses: {
        200: ok("Bookings", "bookings fetched", {
          from: "2026-12-01",
          to: "2026-12-31",
          counts: { all: 310, pending: 20, upcoming: 90, completed: 190, cancelled: 6, rejected: 4 },
          bookings: [
            {
              id: 41,
              date: "2026-12-12",
              startTime: "18:00",
              endTime: "19:00",
              status: "pending",
              totalPrice: 600,
              depositPaid: 120,
              player: { id: 12, name: "Omar Gamal", email: "omar@example.com" },
              venue: { id: 3, name: "Greenfield Arena", city: "Cairo" },
              owner: { id: 86, name: "Ahmed Hassan" },
            },
          ],
        }, META),
        400: fail("Bad query", {
          status: "status must be all, pending, upcoming, completed, cancelled or rejected",
          from: "from must be YYYY-MM-DD",
          ...paging400,
          ...listQueryErrors(["date", "totalPrice", "id"]),
        }),
        ...auth,
      },
    },
  },

  "/admins/bookings/{id}": {
    get: bookings.ops.bookingDetails(tags, "Any booking."),
  },
};
