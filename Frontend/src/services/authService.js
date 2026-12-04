import { api, ApiError, refreshAccessToken, setAccessToken } from "../api/client.js";
import { toApiRole, toUser } from "../api/mappers.js";

// The pages show their own text for these error codes. Any other error keeps
// the server's message (e.g. "Password must contain a number").
function rethrow(error, codes) {
  const code = codes[error.message];
  if (code) throw new Error(code, { cause: error });
  throw error;
}

export async function login(email, password) {
  try {
    const { user, token } = await api.post("/auth/login", { email: email.trim(), password });
    setAccessToken(token);
    return toUser(user);
  } catch (error) {
    rethrow(error, { "Invalid email or password": "INVALID_CREDENTIALS" });
  }
}

export async function registerUser({ name, email, phone, password, role = "user" }) {
  try {
    const data = await api.post("/auth/signup", {
      name: name.trim(),
      email: email.trim(),
      phone: phone.replace(/[\s-]/g, ""),
      password,
      role: toApiRole(role),
    });
    setAccessToken(data.token);
    return toUser(data.user);
  } catch (error) {
    rethrow(error, { "Email already exists": "EMAIL_EXISTS" });
  }
}

export async function logout() {
  try {
    await api.post("/auth/logout");
  } catch {
    // already logged out on the server: nothing to do
  } finally {
    setAccessToken(null);
  }
}

// On page load: use the refresh cookie to get a token, then load the user.
// Returns null when there is no valid session.
export async function restoreSession() {
  const token = await refreshAccessToken();
  if (!token) return null;
  try {
    const { user } = await api.get("/users/profile");
    return toUser(user);
  } catch (error) {
    if (error instanceof ApiError && error.status === 0) throw error; // offline: let the app show it
    setAccessToken(null);
    return null;
  }
}

// ---------- forgot password: email -> 6-digit code -> new password ----------

export async function sendOtp(email) {
  await api.post("/auth/forgotPassword", { email: email.trim() });
}

// On success the server sets a short-lived reset cookie for /auth/resetPassword
export async function verifyOtp(email, code) {
  try {
    await api.post("/auth/verifyResetCode", { resetCode: code });
  } catch (error) {
    rethrow(error, {
      "Reset code is invalid or has expired": "INVALID_OTP",
      "Code must be 6 digits": "INVALID_OTP",
    });
  }
}

export async function resetPassword(email, code, newPassword) {
  try {
    await api.post("/auth/resetPassword", { password: newPassword, confirmPassword: newPassword });
  } catch (error) {
    rethrow(error, {
      "Reset session expired. Please verify your code again": "INVALID_OTP",
      "Invalid or expired reset session": "INVALID_OTP",
    });
  }
}
