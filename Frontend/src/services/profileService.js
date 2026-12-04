import { api, setAccessToken } from "../api/client.js";
import { toUser } from "../api/mappers.js";

const WRONG_PASSWORD = "Current password is incorrect";

export function copyUser(user) {
  return { ...user };
}

// changes: { name, phone, email } (only what the user can edit)
export async function updateProfile(userId, changes) {
  const { user } = await api.patch("/users/profile", {
    name: changes.name,
    email: changes.email,
    phone: changes.phone?.replace(/[\s-]/g, ""),
  });
  return toUser(user);
}

export async function changePassword(userId, currentPassword, newPassword) {
  try {
    // the server signs new tokens: the old ones stop working after a password change
    const { token } = await api.patch("/users/profile/changePassword", {
      currentPassword,
      newPassword,
      confirmNewPassword: newPassword,
    });
    setAccessToken(token);
  } catch (error) {
    if (error.message === WRONG_PASSWORD) throw new Error("WRONG_PASSWORD", { cause: error });
    throw error;
  }
}

// photo: the image File the user picked
export async function saveProfilePhoto(userId, photo) {
  const form = new FormData();
  form.append("profilePicture", photo);
  const { user } = await api.post("/users/profile/picture", form);
  return toUser(user);
}

export async function deleteAccount(userId, password) {
  try {
    await api.delete("/users/profile/deleteMe", { currentPassword: password });
    setAccessToken(null);
  } catch (error) {
    if (error.message === WRONG_PASSWORD) throw new Error("WRONG_PASSWORD", { cause: error });
    throw error;
  }
}
