 export const HOME_BY_ROLE = {
  user: "/user",
  owner: "/owner",
  admin: "/admin",
};

export const homeForRole = (role) => HOME_BY_ROLE[role] ?? HOME_BY_ROLE.user;

export const getRedirect = (user, pathname) => {
  const role = user?.role;

  if (role !== "admin" && role !== "owner") return null;

  const home = homeForRole(role);
  const insideHome = pathname === home || pathname.startsWith(`${home}/`);

  return insideHome ? null : home;
};