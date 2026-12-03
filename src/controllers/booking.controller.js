const crypto = require("crypto");
const AppError = require("../utils/apperr");
const { sendSuccess } = require("../utils/apiResponse");
const db = require("../prismaClient");
const {
  uploadToCloudinary,
  deleteFromCloudinary,
} = require("../utils/cloudinary");

const Venue = db.orm.public.Venue;
const Booking = db.orm.public.Booking;

/* ---------- constants ---------- */

const ACTIVE = ["pending", "confirmed"];
const STATUSES = ["pending", "confirmed", "rejected"];
const DEPOSIT_RATE = 0.2;
const CURRENCY = "EGP";
const RECEIPT_TYPES = ["image/jpeg", "image/png", "application/pdf"];

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?\d{10,15}$/;
const REFERENCE_RE = /^EL-[A-HJ-NP-Z2-9]{6}$/;
const REF_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

// Adjust to your Venue model. Used for both select() and in-memory mapping.
const VENUE_CARD_FIELDS = [
  "id",
  "name",
  "imageUrl",
  "area",
  "city",
  "sportType",
];

/* ---------- helpers ---------- */

const pad = (n) => String(n).padStart(2, "0");
const format = (mins) =>
  `${pad(Math.floor((mins % 1440) / 60))}:${pad(mins % 60)}`;

const parseId = (v) => {
  const n = Number(v);
  return Number.isInteger(n) && n > 0 ? n : null;
};

// "YYYY-MM-DD" -> Date at UTC midnight, so the same day always matches
const parseDate = (v) => {
  if (typeof v !== "string" || !DATE_RE.test(v)) return null;
  const d = new Date(`${v}T00:00:00.000Z`);
  return Number.isNaN(d.getTime()) ? null : d;
};

const todayUtc = () => {
  const n = new Date();
  return new Date(
    Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate()),
  );
};

// Postgres unique violation (SQLSTATE 23505). Verify how Prisma 8 surfaces it.
const isUniqueViolation = (e) =>
  e?.code === "23505" || e?.cause?.code === "23505";

// e.g. EL-7K2M9Q
const generateReference = () => {
  let s = "";
  for (let i = 0; i < 6; i++) {
    s += REF_ALPHABET[crypto.randomInt(REF_ALPHABET.length)];
  }
  return `EL-${s}`;
};

const generateSlots = (venue) => {
  if (!(venue.bookingDuration > 0)) return [];

  const [oh, om] = venue.openingTime.split(":").map(Number);
  const [ch, cm] = venue.closingTime.split(":").map(Number);
  const open = oh * 60 + om;
  let close = ch * 60 + cm;
  if (close <= open) close += 1440;

  const slots = [];
  for (
    let s = open;
    s + venue.bookingDuration <= close;
    s += venue.bookingDuration
  ) {
    slots.push({
      startTime: format(s),
      endTime: format(s + venue.bookingDuration),
    });
  }
  return slots;
};

const calcPricing = (venue) => {
  const total = Math.round((venue.hourlyPrice * venue.bookingDuration) / 60);
  const deposit = Math.round(total * DEPOSIT_RATE);
  return { total, deposit, remaining: total - deposit };
};

const venueCard = (venue) =>
  Object.fromEntries(VENUE_CARD_FIELDS.map((k) => [k, venue[k]]));

// Hide internal fields from API responses
const toPublic = ({ receiptPublicId, ...booking }) => booking;

const findBookableVenue = async (id) => {
  const venue = await Venue.whereUnique({ id }).first();
  return venue && venue.status === "approved" && venue.isActive ? venue : null;
};

// Validates venue + date + start time. Throws AppError on any problem.
const resolveSlot = async ({ venueId, date, startTime }) => {
  const id = parseId(venueId);
  if (!id) throw new AppError("Invalid venue id", 400);

  const parsedDate = parseDate(date);
  if (!parsedDate) throw new AppError("date must be YYYY-MM-DD", 400);
  if (parsedDate < todayUtc()) {
    throw new AppError("Cannot book a past date", 400);
  }

  if (typeof startTime !== "string" || !TIME_RE.test(startTime)) {
    throw new AppError("startTime must be HH:mm", 400);
  }

  const venue = await findBookableVenue(id);
  if (!venue) throw new AppError("Invalid venue", 404);

  const slot = generateSlots(venue).find((s) => s.startTime === startTime);
  if (!slot) throw new AppError("Invalid time slot", 400);

  return { venue, slot, date: parsedDate };
};

// "Player details" section of the design
const parseContact = (body) => {
  const fullName = String(body.fullName ?? "").trim();
  const phone = String(body.phone ?? "").replace(/[\s-]/g, "");
  const email = String(body.email ?? "")
    .trim()
    .toLowerCase();
  const notes = String(body.notes ?? "").trim();

  if (fullName.length < 2 || fullName.length > 100) {
    throw new AppError("Full name is required (2-100 characters)", 400);
  }
  if (!PHONE_RE.test(phone)) {
    throw new AppError("Invalid phone number", 400);
  }
  if (!EMAIL_RE.test(email)) {
    throw new AppError("Invalid email address", 400);
  }
  if (notes.length > 500) {
    throw new AppError("Note must be 500 characters or less", 400);
  }

  return { fullName, phone, email, notes: notes || null };
};

/* ---------- controllers ---------- */

// Slot picker: GET /bookings/venues/:id/slots?date=YYYY-MM-DD
exports.getVenueSlots = async (req, res) => {
  const id = parseId(req.params.id);
  if (!id) throw new AppError("Invalid venue id", 400);

  const date = parseDate(req.query.date);
  if (!date) throw new AppError("date must be YYYY-MM-DD", 400);

  const venue = await findBookableVenue(id);
  if (!venue) throw new AppError("Invalid venue", 404);

  const bookings = await Booking.where({ venueId: venue.id, date })
    .where((b) => b.status.in(ACTIVE))
    .all();

  const taken = new Set(bookings.map((b) => b.startTime));

  const slots = generateSlots(venue).map((s) => ({
    ...s,
    available: !taken.has(s.startTime),
  }));

  return sendSuccess(
    res,
    { data: { price: venue.hourlyPrice, slots } },
    "slots fetched",
  );
};

// "Complete your booking" page: GET /bookings/checkout?venueId=&date=&startTime=
// Returns everything the page shows before the player confirms.
exports.getCheckout = async (req, res) => {
  const { venue, slot, date } = await resolveSlot(req.query);

  const taken = await Booking.where({
    venueId: venue.id,
    date,
    startTime: slot.startTime,
  })
    .where((b) => b.status.in(ACTIVE))
    .first();
  if (taken) throw new AppError("This slot is already booked", 409);

  const { total, deposit, remaining } = calcPricing(venue);
  const reference = generateReference();

  return sendSuccess(
    res,
    {
      data: {
        checkout: {
          reference,
          venue: venueCard(venue),
          date: req.query.date,
          startTime: slot.startTime,
          endTime: slot.endTime,
          durationMinutes: venue.bookingDuration,
          pricing: {
            currency: CURRENCY,
            total,
            deposit,
            payAtVenue: remaining,
            totalToPay: deposit,
          },
          payment: {
            method: "instapay",
            amountToTransfer: deposit,
            address: venue.instapayAddress,
            recipientName: venue.name,
            transferNote: reference,
          },
          // prefill for the Player details form; adjust to your user model
          player: {
            fullName: req.user.name,
            phone: req.user.phone,
            email: req.user.email,
          },
        },
      },
    },
    "checkout ready",
  );
};

// "Confirm booking" button: POST /bookings (multipart/form-data)
// fields: venueId, date, startTime, reference, fullName, phone, email, notes
// file:   receipt (JPG, PNG or PDF, max 10 MB)
exports.createBooking = async (req, res) => {
  if (!req.file) throw new AppError("Receipt file is required", 400);
  if (!RECEIPT_TYPES.includes(req.file.mimetype)) {
    throw new AppError("Receipt must be a JPG, PNG or PDF", 400);
  }

  const contact = parseContact(req.body);

  const { reference } = req.body;
  if (typeof reference !== "string" || !REFERENCE_RE.test(reference)) {
    throw new AppError("Invalid booking reference", 400);
  }

  const { venue, slot, date } = await resolveSlot(req.body);
  const { total, deposit, remaining } = calcPricing(venue);

  // Upload first, so nothing is deleted if the upload fails
  const result = await uploadToCloudinary(req.file.buffer, "receipts");
  let oldReceiptId = null;

  try {
    const booking = await db.transaction(async (tx) => {
      const bookings = tx.orm.public.Booking;

      const old = await bookings
        .where({ venueId: venue.id, date, startTime: slot.startTime })
        .first();

      if (old && ACTIVE.includes(old.status)) {
        throw new AppError("This slot is already booked", 409);
      }
      if (old) {
        await bookings.whereUnique({ id: old.id }).delete();
        oldReceiptId = old.receiptPublicId;
      }

      return bookings.create({
        reference,
        playerId: req.user.id,
        venueId: venue.id,
        date,
        startTime: slot.startTime,
        endTime: slot.endTime,
        totalPrice: total,
        depositPaid: deposit,
        remaining,
        contactName: contact.fullName,
        contactPhone: contact.phone,
        contactEmail: contact.email,
        notes: contact.notes,
        receiptUrl: result.secure_url,
        receiptPublicId: result.public_id,
      });
    });

    // Best-effort cleanup of the replaced booking's receipt
    if (oldReceiptId) {
      deleteFromCloudinary(oldReceiptId).catch(console.error);
    }

    return sendSuccess(
      res,
      { data: { booking: { ...toPublic(booking), venue: venueCard(venue) } } },
      "booking submitted",
      201,
    );
  } catch (error) {
    await deleteFromCloudinary(result.public_id).catch(console.error);
    if (isUniqueViolation(error)) {
      throw new AppError(
        "This slot or booking reference is already taken, please refresh",
        409,
      );
    }
    throw error;
  }
};

exports.getMyBookings = async (req, res) => {
  const bookings = await Booking.where({ playerId: req.user.id })
    .include("venue", (v) => v.select(...VENUE_CARD_FIELDS))
    .orderBy((b) => b.date.desc())
    .all();

  return sendSuccess(
    res,
    { data: { bookings: bookings.map(toPublic) } },
    "bookings fetched",
  );
};

// Owner view. Contact details come from the booking itself, so the
// player's account row (and its password hash) is never loaded.
exports.getVenueBookings = async (req, res) => {
  const id = parseId(req.params.venueId);
  if (!id) throw new AppError("Invalid venue id", 400);

  const { status } = req.query;
  if (status && !STATUSES.includes(status)) {
    throw new AppError("Invalid status filter", 400);
  }

  const venue = await Venue.whereUnique({ id }).first();
  if (!venue) throw new AppError("Venue not found", 404);
  if (venue.ownerId !== req.user.id) throw new AppError("Not allowed", 403);

  let query = Booking.where({ venueId: venue.id });
  if (status) query = query.where({ status });

  const bookings = await query.orderBy((b) => b.date.desc()).all();

  return sendSuccess(
    res,
    { data: { bookings: bookings.map(toPublic) } },
    "bookings fetched",
  );
};

exports.updateBookingStatus = async (req, res) => {
  const id = parseId(req.params.id);
  if (!id) throw new AppError("Invalid booking id", 400);

  const { status } = req.body;
  const rejectionReason = req.body.rejectionReason?.trim();

  if (!["confirmed", "rejected"].includes(status)) {
    throw new AppError("Status must be confirmed or rejected", 400);
  }
  if (status === "rejected" && !rejectionReason) {
    throw new AppError("Rejection reason is required", 400);
  }

  const booking = await Booking.whereUnique({ id }).first();
  if (!booking) throw new AppError("Booking not found", 404);

  const venue = await Venue.whereUnique({ id: booking.venueId }).first();
  if (!venue || venue.ownerId !== req.user.id) {
    throw new AppError("Not allowed", 403);
  }

  // Conditional update: only succeeds if it's still pending
  const updated = await Booking.whereUnique({ id: booking.id })
    .where({ status: "pending" })
    .update({
      status,
      rejectionReason: status === "rejected" ? rejectionReason : null,
    });

  if (!updated) throw new AppError("Booking already reviewed", 409);

  return sendSuccess(
    res,
    { data: { booking: toPublic(updated) } },
    `booking ${status}`,
  );
};
