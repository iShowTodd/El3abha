const AppError = require("../utils/apperr");
const { sendSuccess } = require("../utils/apiResponse");
const { isUniqueViolation } = require("../utils/isUniqueViolation");
const {
  uploadToCloudinary,
  deleteFromCloudinary,
} = require("../utils/cloudinary");
const db = require("../prismaClient");

const Venue = db.orm.public.Venue;
const Booking = db.orm.public.Booking;

const DEPOSIT_PERCENT = 0.2; // player pays 20% now, the rest at the venue
const ACTIVE_STATUSES = ["pending", "confirmed"]; // these statuses block a slot

// ---------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------

// "18:30" -> 1110
function toMinutes(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

// 1110 -> "18:30"   (1500 -> "01:00", after midnight)
function toTime(totalMinutes) {
  const hours = Math.floor(totalMinutes / 60) % 24;
  const minutes = totalMinutes % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

// Builds every slot between opening and closing time.
// Example: 16:00 -> 02:00 with 60 min = 16:00, 17:00, ... 01:00
function getSlots(venue) {
  const open = toMinutes(venue.openingTime);
  let close = toMinutes(venue.closingTime);
  if (close <= open) close += 24 * 60; // the venue closes after midnight

  const slots = [];
  for (
    let start = open;
    start + venue.bookingDuration <= close;
    start += venue.bookingDuration
  ) {
    slots.push({
      start, // minutes from the start of the day, used for the "past" check
      startTime: toTime(start),
      endTime: toTime(start + venue.bookingDuration),
    });
  }
  return slots;
}

// true if this slot on this date has already started
function isPastSlot(date, slot) {
  const slotStart = new Date(`${date}T00:00:00`);
  slotStart.setMinutes(slot.start);
  return slotStart < new Date();
}

function getPrices(venue) {
  const total = Math.round((venue.hourlyPrice * venue.bookingDuration) / 60);
  const deposit = Math.round(total * DEPOSIT_PERCENT);
  return { total, deposit, payAtVenue: total - deposit };
}

// The venue info shown in the "Booking summary" card
function venueSummary(venue) {
  return {
    id: venue.id,
    name: venue.name,
    city: venue.city,
    neighborhood: venue.neighborhood,
    sportCategory: venue.sportCategory,
    imageUrl: venue.photos?.[0]?.imageUrl || null,
  };
}

// Never send the Cloudinary id to the client
function hideInternalFields(booking) {
  const { receiptPublicId, ...rest } = booking;
  return rest;
}

// When does this booking start and end? (booking must include its venue)
// A slot like 01:00 is after midnight, so it is on the next calendar day.
function getBookingTimes(booking) {
  const day = new Date(booking.date).toISOString().slice(0, 10); // "2026-12-12"
  let startMinutes = toMinutes(booking.startTime);
  let endMinutes = toMinutes(booking.endTime);
  if (startMinutes < toMinutes(booking.venue.openingTime)) startMinutes += 24 * 60;
  if (endMinutes <= startMinutes) endMinutes += 24 * 60;

  const start = new Date(`${day}T00:00:00`);
  start.setMinutes(startMinutes);
  const end = new Date(`${day}T00:00:00`);
  end.setMinutes(endMinutes);
  return { start, end };
}

// The status shown on the "Booking History" page.
// The database only has pending / confirmed / rejected / cancelled,
// so a confirmed booking becomes "upcoming" or "completed" by its time.
function getPageStatus(booking) {
  if (booking.status !== "confirmed") return booking.status;
  return getBookingTimes(booking).end < new Date() ? "completed" : "upcoming";
}

// A player can cancel a pending or confirmed booking that has not started yet
function canCancel(booking) {
  return (
    ACTIVE_STATUSES.includes(booking.status) &&
    getBookingTimes(booking).start > new Date()
  );
}

// One row of the "Games played" table
function historyRow(booking) {
  return {
    id: booking.id,
    venue: venueSummary(booking.venue),
    date: new Date(booking.date).toISOString().slice(0, 10),
    startTime: booking.startTime,
    endTime: booking.endTime,
    paid: booking.depositPaid,
    totalPrice: booking.totalPrice,
    status: getPageStatus(booking),
    canCancel: canCancel(booking),
  };
}

// Checks the venue exists, the slot is real, not in the past and not taken.
// (The format of venueId / date / startTime is checked in booking.validator.js)
// Used by both checkout and create booking.
async function checkSlot(venueId, date, startTime) {
  const venue = await Venue.whereUnique({ id: Number(venueId) })
    .include("photos")
    .first();
  if (!venue || venue.status !== "approved" || !venue.isActive) {
    throw new AppError("Venue not found", 404);
  }

  const slot = getSlots(venue).find((s) => s.startTime === startTime);
  if (!slot) {
    throw new AppError(
      `Invalid time. Venue is open ${venue.openingTime} - ${venue.closingTime}`,
      400,
    );
  }
  if (isPastSlot(date, slot)) {
    throw new AppError("This time has already passed", 400);
  }

  const existing = await Booking.where({
    venueId: venue.id,
    date: new Date(date),
    startTime,
  }).first();
  if (existing && ACTIVE_STATUSES.includes(existing.status)) {
    throw new AppError("This slot is already booked", 409);
  }

  return { venue, slot, existing };
}

// ---------------------------------------------------------------
// GET /bookings/venues/:id/slots?date=2026-12-12
// Slot picker: all slots of the day and whether each one is free
// ---------------------------------------------------------------
exports.getVenueSlots = async (req, res) => {
  const { date } = req.query;

  const venue = await Venue.whereUnique({ id: Number(req.params.id) }).first();
  if (!venue || venue.status !== "approved" || !venue.isActive) {
    throw new AppError("Venue not found", 404);
  }

  const bookings = await Booking.where({ venueId: venue.id, date: new Date(date) })
    .where((b) => b.status.in(ACTIVE_STATUSES))
    .all();
  const takenTimes = bookings.map((b) => b.startTime);

  const slots = getSlots(venue).map((slot) => ({
    startTime: slot.startTime,
    endTime: slot.endTime,
    available: !takenTimes.includes(slot.startTime) && !isPastSlot(date, slot),
  }));

  return sendSuccess(res, { price: venue.hourlyPrice, slots }, "slots fetched");
};

// ---------------------------------------------------------------
// GET /bookings/checkout?venueId=2&date=2026-12-12&startTime=18:00
// Everything the "Complete your booking" page shows
// ---------------------------------------------------------------
exports.getCheckout = async (req, res) => {
  const { venueId, date, startTime } = req.query;
  const { venue, slot } = await checkSlot(venueId, date, startTime);
  const prices = getPrices(venue);

  return sendSuccess(
    res,
    {
      // "Player details" form (pre-filled from the logged in user)
      player: {
        fullName: req.user.name,
        phone: req.user.phone,
        email: req.user.email,
      },
      // "Booking summary" card
      summary: {
        venue: venueSummary(venue),
        date,
        startTime: slot.startTime,
        endTime: slot.endTime,
        durationMinutes: venue.bookingDuration,
        currency: "EGP",
        total: prices.total,
        depositToPayNow: prices.deposit,
        payAtVenue: prices.payAtVenue,
        totalToPay: prices.deposit,
      },
      // "Transfer with InstaPay" box
      payment: {
        method: "instapay",
        amountToTransfer: prices.deposit,
        instapayAddress: venue.instapayAddress,
        recipientName: venue.name,
      },
    },
    "checkout ready",
  );
};

// ---------------------------------------------------------------
// POST /bookings   (form-data)
// "Confirm booking" button
// fields: venueId, date, startTime, fullName, phone, email, notes
// file:   receipt (JPG, PNG or PDF, max 10 MB)
// ---------------------------------------------------------------
exports.createBooking = async (req, res) => {
  // already validated and cleaned by createBookingValidator
  const { venueId, date, startTime, fullName, phone, email, notes } = req.body;

  // 1) check the venue and the slot
  const { venue, slot, existing } = await checkSlot(venueId, date, startTime);
  const prices = getPrices(venue);

  // 2) upload the receipt
  const receipt = await uploadToCloudinary(req.file.buffer, "receipts");

  try {
    // a rejected / cancelled booking still holds this slot in the table, remove it
    if (existing) {
      await Booking.whereUnique({ id: existing.id }).delete();
      deleteFromCloudinary(existing.receiptPublicId).catch(console.error);
    }

    // 3) save the booking
    const booking = await Booking.create({
      playerId: req.user.id,
      venueId: venue.id,
      date: new Date(date),
      startTime: slot.startTime,
      endTime: slot.endTime,
      totalPrice: prices.total,
      depositPaid: prices.deposit,
      remaining: prices.payAtVenue,
      contactName: fullName,
      contactPhone: phone,
      contactEmail: email,
      notes: notes || null,
      receiptUrl: receipt.secure_url,
      receiptPublicId: receipt.public_id,
    });

    return sendSuccess(
      res,
      { booking: { ...hideInternalFields(booking), venue: venueSummary(venue) } },
      "booking submitted, waiting for the owner to review your payment",
      201,
    );
  } catch (error) {
    // the booking was not saved, so delete the uploaded receipt
    deleteFromCloudinary(receipt.public_id).catch(console.error);

    // two players booked the same slot at the same moment
    if (isUniqueViolation(error)) {
      throw new AppError("This slot was just booked, please pick another", 409);
    }
    throw error;
  }
};

// ---------------------------------------------------------------
// GET /bookings/my?status=upcoming&limit=7
// "Booking History" page: top cards, tab counts and the table
// status: all | upcoming | pending | completed | cancelled | rejected
// limit:  how many rows to return (leave it out for "View all")
// ---------------------------------------------------------------
exports.getMyBookings = async (req, res) => {
  const status = req.query.status || "all";
  const limit = req.query.limit ? Number(req.query.limit) : null;

  const bookings = await Booking.where({ playerId: req.user.id })
    .include("venue", (venue) => venue.include("photos"))
    .all();

  // newest first
  const rows = bookings
    .map(historyRow)
    .sort((a, b) =>
      `${b.date} ${b.startTime}`.localeCompare(`${a.date} ${a.startTime}`),
    );

  // numbers in the tabs: All (7) Upcoming (2) ...
  const counts = {
    all: rows.length,
    upcoming: rows.filter((r) => r.status === "upcoming").length,
    pending: rows.filter((r) => r.status === "pending").length,
    completed: rows.filter((r) => r.status === "completed").length,
    cancelled: rows.filter((r) => r.status === "cancelled").length,
    rejected: rows.filter((r) => r.status === "rejected").length,
  };

  // top cards
  const upcoming = rows
    .filter((r) => r.status === "upcoming")
    .sort((a, b) =>
      `${a.date} ${a.startTime}`.localeCompare(`${b.date} ${b.startTime}`),
    );
  const thisMonth = new Date().toLocaleDateString("en-CA").slice(0, 7); // "2026-12"
  const stats = {
    upcomingGames: upcoming.length,
    nextGame: upcoming[0] ? upcoming[0].date : null,
    gamesPlayed: counts.completed,
    gamesPlayedThisMonth: rows.filter(
      (r) => r.status === "completed" && r.date.startsWith(thisMonth),
    ).length,
  };

  // the table
  let list = status === "all" ? rows : rows.filter((r) => r.status === status);
  if (limit) list = list.slice(0, limit);

  return sendSuccess(
    res,
    { stats, counts, bookings: list },
    "bookings fetched",
  );
};

// ---------------------------------------------------------------
// GET /bookings/:id
// "Details" button. The player who booked, the venue owner or an admin.
// ---------------------------------------------------------------
exports.getBookingDetails = async (req, res) => {
  const booking = await Booking.whereUnique({ id: Number(req.params.id) })
    .include("venue", (venue) => venue.include("photos"))
    .first();
  if (!booking) throw new AppError("Booking not found", 404);

  const isPlayer = booking.playerId === req.user.id;
  const isOwner = booking.venue.ownerId === req.user.id;
  if (!isPlayer && !isOwner && req.user.role !== "ADMIN") {
    throw new AppError("Booking not found", 404);
  }

  return sendSuccess(
    res,
    {
      booking: {
        ...hideInternalFields(booking),
        ...historyRow(booking),
        venue: {
          ...venueSummary(booking.venue),
          streetAddress: booking.venue.streetAddress,
          contactPhone: booking.venue.contactPhone,
        },
      },
    },
    "booking fetched",
  );
};

// ---------------------------------------------------------------
// PATCH /bookings/:id/cancel
// "Cancel" button. Only the player who booked, and only before it starts.
// ---------------------------------------------------------------
exports.cancelBooking = async (req, res) => {
  const booking = await Booking.whereUnique({ id: Number(req.params.id) })
    .include("venue")
    .first();
  if (!booking || booking.playerId !== req.user.id) {
    throw new AppError("Booking not found", 404);
  }
  if (!canCancel(booking)) {
    throw new AppError(
      `This booking can't be cancelled (it is ${getPageStatus(booking)})`,
      409,
    );
  }

  const updated = await Booking.whereUnique({ id: booking.id }).update({
    status: "cancelled",
  });

  return sendSuccess(
    res,
    { booking: hideInternalFields(updated) },
    "booking cancelled",
  );
};

// ---------------------------------------------------------------
// GET /bookings/venue/:venueId?status=pending
// Owner (or admin) sees the bookings of one venue
// ---------------------------------------------------------------
exports.getVenueBookings = async (req, res) => {
  const venue = await Venue.whereUnique({ id: Number(req.params.venueId) }).first();
  if (!venue) throw new AppError("Venue not found", 404);
  if (req.user.role !== "ADMIN" && venue.ownerId !== req.user.id) {
    throw new AppError("You are not the owner of this venue", 403);
  }

  const filter = { venueId: venue.id };
  if (req.query.status) filter.status = req.query.status;

  const bookings = await Booking.where(filter)
    .orderBy((b) => b.date.desc())
    .all();

  return sendSuccess(
    res,
    { bookings: bookings.map(hideInternalFields) },
    "bookings fetched",
  );
};

// ---------------------------------------------------------------
// PATCH /bookings/:id/status
// body: { "status": "confirmed" }
//   or  { "status": "rejected", "rejectionReason": "..." }
// ---------------------------------------------------------------
exports.updateBookingStatus = async (req, res) => {
  // already validated by updateStatusValidator
  const { status, rejectionReason } = req.body;

  const booking = await Booking.whereUnique({ id: Number(req.params.id) }).first();
  if (!booking) throw new AppError("Booking not found", 404);

  const venue = await Venue.whereUnique({ id: booking.venueId }).first();
  if (req.user.role !== "ADMIN" && venue.ownerId !== req.user.id) {
    throw new AppError("You are not the owner of this venue", 403);
  }

  if (booking.status !== "pending") {
    throw new AppError(`Booking is already ${booking.status}`, 409);
  }

  const updated = await Booking.whereUnique({ id: booking.id }).update({
    status,
    rejectionReason: status === "rejected" ? rejectionReason : null,
  });

  return sendSuccess(
    res,
    { booking: hideInternalFields(updated) },
    `booking ${status}`,
  );
};
