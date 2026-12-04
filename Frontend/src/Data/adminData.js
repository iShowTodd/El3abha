// Single source of mock data for the whole Admin module.
// When the real backend is ready, replace these arrays by API calls in services/adminService.js.
import football from "../assets/images/staduim.png";

/* ───────── Overview ───────── */
export const overviewStats = [
  { value: "12,480", label: "Active players", note: "+9.2% this month" },
  { value: "86", label: "Verified owners", note: "6 joined this month" },
  { value: "48", label: "Approved stadiums", note: "8 awaiting review" },
  { value: "1,284", label: "October bookings", note: "+16.3% vs September" },
];

export const overviewActions = [
  { label: "Stadium approvals · 8 pending", routeKey: "approvals" },
  { label: "Open complaints · 3 cases", routeKey: "complaints" },
  { label: "Owner verification · 2 pending", routeKey: "users" },
];

export const recentActivity = [
  {
    event: "Stadium submitted",
    details: "Dina Samy · Greenfield Arena · Today · 3:42 PM · Pending",
    actionLabel: "Review",
    routeKey: "approvals",
  },
  {
    event: "Booking PZ-10482",
    details: "Omar Hassan · Cairo Kickoff · Today · 2:18 PM · Confirmed",
    actionLabel: "View",
    routeKey: "bookings",
  },
  {
    event: "Complaint C-203",
    details: "Youssef Ali · Facility issue · Today · 1:05 PM · Open",
    actionLabel: "Investigate",
    routeKey: "complaints",
  },
  {
    event: "Owner verified",
    details: "Amr Nabil · Yesterday · Approved",
    actionLabel: "View owner",
    routeKey: "users",
  },
];

/* ───────── Bookings ───────── */
export const bookingsMonthTotal = "1,284";

export const bookings = [
  { id: "PZ-10482", player: "Omar Hassan", stadium: "Cairo Kickoff", owner: "Ahmed Mostafa", slot: "18 Oct · 7–8 PM", price: "EGP 630", status: "Confirmed" },
  { id: "PZ-10483", player: "Nour Ahmed", stadium: "Nile Hoops", owner: "Ahmed Mostafa", slot: "18 Oct · 6–7 PM", price: "EGP 480", status: "Confirmed" },
  { id: "PZ-10485", player: "Karim Salah", stadium: "Westside Padel", owner: "Ahmed Mostafa", slot: "18 Oct · 8–9 PM", price: "EGP 830", status: "Confirmed" },
  { id: "PZ-10480", player: "Mariam Nabil", stadium: "Heliopolis Sports", owner: "Laila Fathy", slot: "17 Oct · 5–6 PM", price: "", status: "Cancelled" },
  { id: "PZ-10388", player: "Hany Salem", stadium: "Cairo Kickoff", owner: "Ahmed Mostafa", slot: "09 Oct · 9–10 PM", price: "EGP 630", status: "Completed" },
];

/* ───────── Complaints ───────── */
export const complaintAdmins = ["Salma Adel", "Khaled Ibrahim", "Nada Emad"];
export const resolutionTypes = ["Request facility update", "Refund player", "Warn owner", "No action needed"];

export const complaints = [
  {
    id: "C-203", issue: "Changing room issue", reporter: "Youssef Ali", stadium: "Cairo Kickoff Arena",
    priority: "Medium", status: "Open", reported: "October 11 · 1:05 PM",
    message: "The changing room was closed during our game on October 10. It was listed as included in the venue facilities.",
    timeline: ["1:05 PM · Complaint received", "1:22 PM · Assigned to Salma Adel", "1:35 PM · Owner contacted; response pending"],
    assignTo: "Salma Adel", resolution: "Request facility update",
    reply: "We've contacted the owner and will follow up within 24 hours.",
    note: "Confirm changing room availability before closing this case.",
  },
  {
    id: "C-202", issue: "Refund delay", reporter: "Mariam Nabil", stadium: "Heliopolis Sports",
    priority: "High", status: "In review", reported: "October 10 · 11:30 AM",
    message: "My refund has not arrived after 5 days.",
    timeline: ["11:30 AM · Complaint received"],
    assignTo: "Khaled Ibrahim", resolution: "Refund player", reply: "", note: "",
  },
  {
    id: "C-201", issue: "Incorrect photos", reporter: "Nour Ahmed", stadium: "Palm Sports Center",
    priority: "Medium", status: "Open", reported: "October 9 · 4:10 PM",
    message: "The photos do not match the real pitch.",
    timeline: ["4:10 PM · Complaint received"],
    assignTo: "Salma Adel", resolution: "Warn owner", reply: "", note: "",
  },
  {
    id: "C-198", issue: "Slot conflict", reporter: "Hany Salem", stadium: "Nile Hoops Court",
    priority: "Low", status: "Resolved", reported: "October 5 · 6:00 PM",
    message: "Two teams were booked in the same slot.",
    timeline: ["6:00 PM · Complaint received", "6:30 PM · Resolved"],
    assignTo: "Nada Emad", resolution: "No action needed", reply: "Resolved with the owner.", note: "",
  },
];

/* ───────── Reports ───────── */
export const sportOptions = ["All sports", "Football", "Basketball", "Padel"];
export const cityOptions = ["All cities", "Cairo", "Giza"];
export const reportSports = ["Football", "Basketball", "Padel"];

export const reportStats = [
  { value: "EGP 770,400", label: "Gross booking value", note: "+16.3% vs September" },
  { value: "EGP 115,560", label: "Platform revenue", note: "Commission + service fees" },
  { value: "1,156", label: "Completed bookings", note: "90% completion rate" },
  { value: "4.2%", label: "Cancellation rate", note: "−1.1% vs September" },
];

export const reportStadiums = [
  { name: "Cairo Kickoff Arena", owner: "Ahmed Mostafa", sport: "Football", city: "Cairo", bookings: 34, revenue: 20400, occupancy: 78 },
  { name: "Westside Padel Club", owner: "Ahmed Mostafa", sport: "Padel", city: "Giza", bookings: 23, revenue: 18400, occupancy: 74 },
  { name: "Nile Hoops Court", owner: "Ahmed Mostafa", sport: "Basketball", city: "Cairo", bookings: 21, revenue: 9450, occupancy: 64 },
  { name: "Heliopolis Sports", owner: "Laila Fathy", sport: "Football", city: "Cairo", bookings: 19, revenue: 10450, occupancy: 61 },
];

/* ───────── Settings ───────── */
export const defaultGeneralSettings = {
  name: "El3abha",
  email: "support@El3abha.eg",
  currency: "EGP · Egyptian pounds",
  timezone: "Africa / Cairo",
  language: "English",
};

export const defaultPolicies = {
  fee: "30",
  commission: "10",
  cutoff: "24 hours before booking",
  requireApproval: true,
  instantBooking: true,
};

export const defaultNotifications = {
  payment: true,
  approvals: true,
  complaints: true,
  weekly: true,
};

export const settingsAdmins = [
  { name: "Salma Adel", role: "Platform admin", status: "Active" },
  { name: "Khaled Ibrahim", role: "Super admin", status: "Active" },
  { name: "Nada Emad", role: "Invitation sent", status: "Pending" },
];

/* ───────── Sports categories ───────── */
export const sportsCategories = [
  { id: 1, name: "Football", image: football, status: "Active", stadiums: 24, bookings: 642, description: "Football pitches for friendly games, training and weekly leagues.", order: 1, icon: "Football", venues: "5-a-side, 7-a-side, full pitch" },
  { id: 2, name: "Basketball", image: football, status: "Active", stadiums: 10, bookings: 256, description: "Basketball courts for casual games and training.", order: 2, icon: "Basketball", venues: "Full court, half court, indoor" },
  { id: 3, name: "Padel", image: football, status: "Active", stadiums: 14, bookings: 386, description: "Padel courts for friendly matches and tournaments.", order: 3, icon: "Padel", venues: "Indoor court, outdoor court" },
];

/* ───────── Stadium approvals ───────── */
export const approvalStadiums = [
  {
    id: 1,
    name: "Greenfield Arena",
    owner: "Dina Samy",
    location: "Nasr City",
    sport: "Football",
    rate: 550,
    photo: football,
    submitted: "11 Oct 2026",
    status: "Pending",
    description: "A new 5-a-side artificial turf football pitch in Nasr City, with floodlights and changing rooms.",
    note: "Awaiting the owner's updated ownership document.",
    checklist: [true, true, false, true],
    rejectReason: "",
  },
  {
    id: 2,
    name: "Palm Padel Courts",
    owner: "Amr Nabil",
    location: "6th of October",
    sport: "Padel",
    rate: 750,
    photo: football,
    submitted: "10 Oct 2026",
    status: "Pending",
    description: "Two outdoor padel courts with lighting and a small cafe.",
    note: "",
    checklist: [false, false, false, false],
    rejectReason: "",
  },
  {
    id: 3,
    name: "Heliopolis Hoops",
    owner: "Laila Fathy",
    location: "Heliopolis",
    sport: "Basketball",
    rate: 400,
    photo: football,
    submitted: "10 Oct 2026",
    status: "Pending",
    description: "Indoor basketball court with wooden flooring.",
    note: "",
    checklist: [false, false, false, false],
    rejectReason: "",
  },
];

/* ───────── Users & owners ───────── */
export const accountsTotal = "12,566";

export const accounts = [
  { id: "U-2041", name: "Omar Hassan", email: "omar.hassan@email.com", role: "User", status: "Active" },
  { id: "O-0086", name: "Ahmed Mostafa", email: "ahmed.mostafa@email.com", role: "Stadium Owner", status: "Verified" },
  { id: "O-0087", name: "Dina Samy", email: "dina.samy@email.com", role: "Stadium Owner", status: "Pending verification" },
  { id: "O-0085", name: "Amr Nabil", email: "amr.nabil@email.com", role: "Stadium Owner", status: "Verified" },
  { id: "U-1984", name: "Hany Salem", email: "hany.salem@email.com", role: "User", status: "Suspended" },
];
