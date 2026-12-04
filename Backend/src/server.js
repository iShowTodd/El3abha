const app = require("./app");
const db = require("./prismaClient");

const PORT = process.env.PORT;

async function startServer() {
  try {
    await db.connect();
    console.log("Database connected successfully");

    const server = app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });

    server.on("error", (err) => {
      console.error("HTTP server error:", err);
      process.exit(1);
    });
  } catch (error) {
    console.error("Failed to connect to the database:", error.message || error);
    process.exit(1);
  }
}
try {
  const u = new URL(process.env.DATABASE_URL);
  console.log("DB host:", u.hostname, "port:", u.port || "5432");
} catch (e) {
  console.log("DATABASE_URL missing or invalid:", process.env.DATABASE_URL);
}

startServer();
