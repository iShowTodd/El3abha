import { mockUsers } from "../Data/Mockdata.js";

const MOCK_OTP = "123456"; // dev only

const wait = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

const findByEmail = (email) =>
  mockUsers.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());

export async function registerUser({ name, email, phone, password, role = "user" }) {
  await wait();
  if (findByEmail(email)) throw new Error("EMAIL_EXISTS");

  const user = {
    id: Date.now(),
    name: name.trim(),
    email: email.trim(),
    phone: phone.trim(),
    city: "",
    memberSince: new Date().toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    }),
    photo: null,
    role,
    password,
    bookings: [],
  };
  mockUsers.push(user);
  return user;
}

export async function sendOtp(email) {
  await wait();
  if (!findByEmail(email)) throw new Error("NO_ACCOUNT");
}

export async function verifyOtp(email, code) {
  await wait();
  if (code !== MOCK_OTP) throw new Error("INVALID_OTP");
}

export async function resetPassword(email, code, newPassword) {
  await verifyOtp(email, code);
  const user = findByEmail(email);
  if (!user) throw new Error("NO_ACCOUNT");
  user.password = newPassword;
}