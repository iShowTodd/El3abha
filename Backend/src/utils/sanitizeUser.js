const PUBLIC_USER_FIELDS = [
  "id",
  "name",
  "email",
  "phone",
  "role",
  "isActive",
  "profilePicture",
  "createdAt", // "Member since" on the profile page
];

const sanitizeUser = (user) => {
  return Object.fromEntries(
    PUBLIC_USER_FIELDS.filter((field) => user[field] !== undefined).map(
      (field) => [field, user[field]],
    ),
  );
};

module.exports = {
  PUBLIC_USER_FIELDS,
  sanitizeUser,
};
