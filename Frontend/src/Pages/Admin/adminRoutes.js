import { HOME_BY_ROLE } from "../Auth/authPaths.js";

const ADMIN_ROOT = HOME_BY_ROLE.admin;

export const ADMIN_ROUTES = {
  overview: ADMIN_ROOT,
  users: `${ADMIN_ROOT}/users`,
  approvals: `${ADMIN_ROOT}/approvals`,
  bookings: `${ADMIN_ROOT}/bookings`,
  messages: `${ADMIN_ROOT}/messages`,
};
