// Prisma ORM 8 puts the PostgreSQL SQLSTATE on `sqlState`, not on `code`.
const isUniqueViolation = (error) =>
  (error?.sqlState ?? error?.cause?.sqlState) === "23505";

module.exports = { isUniqueViolation };