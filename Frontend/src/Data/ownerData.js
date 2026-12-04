// ─────────────────────────────────────────────────────────────────────────────
// MOCK DATA — everything the owner pages show comes from this file (through
// src/services/ownerService.js). When the real API is ready, replace the bodies of the
// functions in api.js; the UI does not need to change.
// ─────────────────────────────────────────────────────────────────────────────

export const owner = { id: 'owner-1', name: 'Ahmed Mostafa', firstName: 'Ahmed', role: 'Stadium Owner' };
export const support = { email: 'support@el3abha.com' };

// Select options
export const sportOptions = ['Football', 'Basketball', 'Padel', 'Tennis'];
export const pitchOptions = [
  '5-a-side · Artificial turf',
  '7-a-side · Artificial turf',
  '11-a-side · Natural grass',
  'Indoor · Hard court',
  'Outdoor · Hard court',
  'Glass court · Artificial turf',
];
export const durationOptions = ['1 hour', '1.5 hours', '2 hours'];
export const facilityOptions = ['Floodlights', 'Parking', 'Changing rooms', 'Showers', 'Water', 'Ball included'];
export const timeOptions = Array.from({ length: 24 }, (_, h) => `${h % 12 === 0 ? 12 : h % 12}:00 ${h < 12 ? 'AM' : 'PM'}`);
export const banks = ['CIB', 'NBE', 'Banque Misr', 'QNB', 'HSBC'];
export const monthOptions = [
  { value: '2026-10', label: 'October 2026', name: 'October' },
  { value: '2026-09', label: 'September 2026', name: 'September' },
];
export const weeks = [
  { id: '2026-10-12', label: 'October 12–18, 2026' },
  { id: '2026-10-19', label: 'October 19–25, 2026' },
];

const FOOTBALL_CARD = '/assets/venues/football.png'; // image shown on the listing card
const FOOTBALL_EDITOR = '/assets/venues/football-editor.png'; // cover + thumbnails in the editor

export const stadiums = [
  {
    id: 's1',
    name: 'Cairo Kickoff Arena',
    sport: 'Football',
    pitchType: '5-a-side · Artificial turf',
    description:
      'A premium football pitch with bright floodlights, quality turf and clean changing rooms. Ideal for weekly games and friendly leagues.',
    price: 600,
    bookingDuration: '1 hour',
    city: 'Cairo',
    neighborhood: 'New Cairo',
    address: 'South 90th Street, near the sports district',
    contact: '+20 100 555 0148',
    mapNote: 'New Cairo · Pin placed',
    facilities: ['Floodlights', 'Parking', 'Changing rooms', 'Showers', 'Water', 'Ball included'],
    opening: '9:00 AM',
    closing: '12:00 AM',
    status: 'active',
    rating: 4.8,
    reviews: 124,
    bookingsByMonth: { '2026-10': 34, '2026-09': 29 },
    lastSaved: 'October 11, 2026',
    cardImage: FOOTBALL_CARD,
    photos: Array(8).fill(FOOTBALL_EDITOR),
  },
  {
    id: 's2',
    name: 'Nile Hoops Court',
    sport: 'Basketball',
    pitchType: 'Outdoor · Hard court',
    description: 'A full-size outdoor basketball court with fresh markings and evening lighting.',
    price: 450,
    bookingDuration: '1 hour',
    city: 'Cairo',
    neighborhood: 'Maadi',
    address: 'Road 9, Maadi',
    contact: '+20 100 555 0172',
    mapNote: 'Maadi · Pin placed',
    facilities: ['Floodlights', 'Parking', 'Water'],
    opening: '9:00 AM',
    closing: '12:00 AM',
    status: 'active',
    rating: 4.7,
    reviews: 86,
    bookingsByMonth: { '2026-10': 21, '2026-09': 18 },
    lastSaved: 'October 2, 2026',
    photos: ['/assets/venues/basketball.png'],
  },
  {
    id: 's3',
    name: 'Westside Padel Club',
    sport: 'Padel',
    pitchType: 'Glass court · Artificial turf',
    description: 'Two panoramic padel courts with a relaxed lounge area. Rackets available on request.',
    price: 800,
    bookingDuration: '1 hour',
    city: 'Cairo',
    neighborhood: 'Sheikh Zayed',
    address: 'Beverly Hills compound, Sheikh Zayed',
    contact: '+20 100 555 0199',
    mapNote: 'Sheikh Zayed · Pin placed',
    facilities: ['Floodlights', 'Parking', 'Changing rooms', 'Showers', 'Water'],
    opening: '9:00 AM',
    closing: '12:00 AM',
    status: 'active',
    rating: 4.9,
    reviews: 203,
    bookingsByMonth: { '2026-10': 23, '2026-09': 17 },
    lastSaved: 'September 28, 2026',
    photos: ['/assets/venues/padel.png'],
  },
];

// status: confirmed | completed | cancelled
export const bookings = [
  { id: 'PZ-10482', player: 'Omar Hassan', stadiumId: 's1', date: '2026-10-18', slot: '7–8 PM', slotLong: 'Oct 18 · 7:00–8:00 PM', whenLong: 'October 18, 7:00–8:00 PM', status: 'confirmed', revenue: 600, phone: '+20 100 234 5678', note: 'We’ll arrive 10 minutes early.' },
  { id: 'PZ-10483', player: 'Nour Ahmed', stadiumId: 's2', date: '2026-10-18', slot: '6–7 PM', slotLong: 'Oct 18 · 6:00–7:00 PM', whenLong: 'October 18, 6:00–7:00 PM', status: 'confirmed', revenue: 450, phone: '+20 111 000 2211', note: '' },
  { id: 'PZ-10485', player: 'Karim Salah', stadiumId: 's3', date: '2026-10-18', slot: '8–9 PM', slotLong: 'Oct 18 · 8:00–9:00 PM', whenLong: 'October 18, 8:00–9:00 PM', status: 'confirmed', revenue: 800, phone: '+20 122 456 7788', note: '' },
  { id: 'PZ-10391', player: 'Omar Hassan', stadiumId: 's2', date: '2026-10-10', slot: '6–7 PM', slotLong: 'Oct 10 · 6:00–7:00 PM', whenLong: 'October 10, 6:00–7:00 PM', status: 'completed', revenue: 450, phone: '+20 100 234 5678', note: '' },
  { id: 'PZ-10388', player: 'Hany Salem', stadiumId: 's1', date: '2026-10-09', slot: '9–10 PM', slotLong: 'Oct 9 · 9:00–10:00 PM', whenLong: 'October 9, 9:00–10:00 PM', status: 'cancelled', revenue: 600, phone: '+20 109 876 5432', note: '' },
];

// Total bookings per month on the server (the list above is just page 1).
export const bookingTotals = { '2026-10': 78, '2026-09': 64 };

export const overviewStats = {
  bookingsThisMonth: 78,
  newBookings: 12,
  occupancy: 72,
  occupancyDelta: 8,
  weekEarnings: 12450,
  gamesToday: 8,
  checkInsRemaining: 5,
  nextPayout: 'Oct 19',
};

// Calendar cells that are NOT "Available". Key: `${stadiumId}` -> `${day.key}|${slot}`
export const slotOverrides = {
  s1: {
    'Fri 16|7:00–8:00 PM': { status: 'booked', label: 'Booked · View game' },
    'Sat 17|8:00–9:00 PM': { status: 'booked', label: 'Booked · View game' },
    'Sun 18|6:00–7:00 PM': { status: 'booked', label: 'Booked · Samir Adel' },
    'Sun 18|7:00–8:00 PM': { status: 'booked', label: 'Booked · Omar · PZ-10482', bookingId: 'PZ-10482' },
    'Sun 18|9:00–10:00 PM': { status: 'blocked', label: 'Blocked · Maintenance' },
  },
};

// Earnings per month. Commission is 10% of gross; pending = net − paid.
export const earnings = {
  '2026-10': { range: 'October 1–11, 2026', gross: 42600, growth: '+18.4%', prev: 'September', paid: 30000, payoutDate: 'October 19' },
  '2026-09': { range: 'September 1–30, 2026', gross: 35980, growth: '+6.2%', prev: 'August', paid: 32382, payoutDate: null },
};

export const transactions = {
  '2026-10': [
    { id: 'PZ-10391', date: 'Oct 10', stadium: 'Nile Hoops Court', gross: 450, status: 'Settled', type: 'booking' },
    { id: 'PZ-10389', date: 'Oct 10', stadium: 'Westside Padel Club', gross: 800, status: 'Settled', type: 'booking' },
    { id: 'PZ-10384', date: 'Oct 09', stadium: 'Cairo Kickoff Arena', gross: 600, status: 'Settled', type: 'booking' },
    { id: 'Payout', date: 'Oct 05', stadium: 'All owned stadiums', gross: 30000, method: 'Bank transfer', status: 'Paid', type: 'payout' },
  ],
  '2026-09': [
    { id: 'PZ-10102', date: 'Sep 28', stadium: 'Westside Padel Club', gross: 800, status: 'Settled', type: 'booking' },
    { id: 'PZ-10077', date: 'Sep 24', stadium: 'Cairo Kickoff Arena', gross: 600, status: 'Settled', type: 'booking' },
    { id: 'Payout', date: 'Sep 20', stadium: 'All owned stadiums', gross: 32382, method: 'Bank transfer', status: 'Paid', type: 'payout' },
  ],
};

export const payout = { holder: 'Ahmed Mostafa', bank: 'CIB', last4: '4821' };

export const notifications = [
  { id: 'n1', tone: 'success', unread: true, title: 'New booking confirmed', body: 'Omar Hassan booked Cairo Kickoff Arena on October 18, 7:00–8:00 PM. PZ-10482 · Venue revenue EGP 600.' },
  { id: 'n2', tone: 'info', unread: true, title: 'Payout scheduled', body: 'Your next payout of EGP 8,340 is scheduled for October 19.' },
  { id: 'n3', tone: 'info', unread: false, title: 'Listing approved', body: 'Westside Padel Club is live and visible to players.' },
];
