import { HOME_BY_ROLE } from "../Auth/authPaths.js";

const ADMIN_ROOT = HOME_BY_ROLE.admin;

export const ADMIN_ROUTES = {
  overview: ADMIN_ROOT,
  users: `${ADMIN_ROOT}/users`,
  approvals: `${ADMIN_ROOT}/approvals`,
  bookings: `${ADMIN_ROOT}/bookings`,
  categories: `${ADMIN_ROOT}/categories`,
  complaints: `${ADMIN_ROOT}/complaints`,
  reports: `${ADMIN_ROOT}/reports`,
  settings: `${ADMIN_ROOT}/settings`,
};
