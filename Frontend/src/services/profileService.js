import { mockUsers } from "../Data/Mockdata.js";

// كل الدوال هنا بتشتغل على mockUsers.
// لما الـ API يجهز، بدّلي جسم كل دالة بطلب فعلي (fetch / axios) وسيبي الاسم والـ arguments زي ما هم. //API

const delay = (ms = 600) => new Promise((resolve) => setTimeout(resolve, ms));

function findUser(userId) {
  const user = mockUsers.find((u) => u.id === userId);
  if (!user) throw new Error("USER_NOT_FOUND");
  return user;
}

export function copyUser(user) {
  return { ...user, bookings: user.bookings ? [...user.bookings] : [] };
}

export async function updateProfile(userId, changes) {
  await delay();
  const user = findUser(userId);
  Object.assign(user, changes);
  return copyUser(user);
}

export async function changePassword(userId, currentPassword, newPassword) {
  await delay();
  const user = findUser(userId);
  if (user.password !== currentPassword) throw new Error("WRONG_PASSWORD");
  user.password = newPassword;
}

export async function saveProfilePhoto(userId, photo) {
  const user = findUser(userId);
  user.photo = photo;
  return copyUser(user);
}

export async function deleteAccount(userId, password) {
  await delay();
  const user = findUser(userId);
  if (user.password !== password) throw new Error("WRONG_PASSWORD");
  mockUsers.splice(mockUsers.indexOf(user), 1);
}
