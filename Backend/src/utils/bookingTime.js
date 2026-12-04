// Time helpers shared by the booking and admin controllers.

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
  if (!(venue.bookingDuration > 0)) return []; // avoid an endless loop on bad data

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

// The status shown in the apps (booking must include its venue).
// The database only has pending / confirmed / rejected / cancelled,
// so a confirmed booking becomes "upcoming" or "completed" by its time.
function getPageStatus(booking) {
  if (booking.status !== "confirmed") return booking.status;
  return getBookingTimes(booking).end < new Date() ? "completed" : "upcoming";
}

// A time as minutes in the venue's day. Times after midnight count as +24h,
// so for a venue open 16:00-02:00, "01:00" is 1500 (after "23:00" = 1380).
function venueMinutes(time, venue) {
  let minutes = toMinutes(time);
  if (minutes < toMinutes(venue.openingTime)) minutes += 24 * 60;
  return minutes;
}

// Is this slot inside one of the blocked time ranges of that day?
// slot comes from getSlots(venue), blocks are BlockedSlot rows of the same date.
function isSlotBlocked(slot, blocks, venue) {
  return blocks.some((block) => {
    const blockStart = venueMinutes(block.startTime, venue);
    let blockEnd = venueMinutes(block.endTime, venue);
    if (blockEnd <= blockStart) blockEnd += 24 * 60;
    const slotEnd = slot.start + venue.bookingDuration;
    return slot.start < blockEnd && slotEnd > blockStart; // the two ranges overlap
  });
}

module.exports = {
  toMinutes,
  toTime,
  getSlots,
  getBookingTimes,
  getPageStatus,
  venueMinutes,
  isSlotBlocked,
};
