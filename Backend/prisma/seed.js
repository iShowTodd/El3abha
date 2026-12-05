require("dotenv/config");
const bcrypt = require("bcryptjs");
const db = require("../src/prismaClient");

const User = db.orm.public.User;

const DEV_PASSWORD = "Test@12345";

const SEED_USERS = [
  {
    name: "Dev Admin",
    email: "admin@el3abha.test",
    phone: "01000000001",
    role: "ADMIN",
  },
  {
    name: "Dev Owner",
    email: "owner@el3abha.test",
    phone: "01000000002",
    role: "OWNER",
  },
  {
    name: "Dev Player",
    email: "player@el3abha.test",
    phone: "01000000003",
    role: "PLAYER",
  },
];

async function main() {
  if (process.env.NODE_ENV === "production") {
    console.error("Refusing to run dev seed when NODE_ENV is production.");
    process.exit(1);
  }

  await db.connect();

  const passwordHash = await bcrypt.hash(DEV_PASSWORD, 12);

  for (const user of SEED_USERS) {
    const existing = await User.where({ email: user.email }).select("id").first();

    await User.upsert({
      create: {
        name: user.name,
        email: user.email,
        phone: user.phone,
        password: passwordHash,
        role: user.role,
        isActive: true,
      },
      update: {
        name: user.name,
        phone: user.phone,
        password: passwordHash,
        role: user.role,
        isActive: true,
      },
      conflictOn: { email: user.email },
    });

    const action = existing ? "updated" : "created";
    console.log(`${action}: ${user.email} (${user.role})`);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Seed failed:", error.message || error);
    process.exit(1);
  });
