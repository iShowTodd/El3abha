const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");
const swaggerUi = require("swagger-ui-express");
require("dotenv").config();

const swaggerSpec = require("./docs/swagger");

const AppError = require("./utils/apperr");
const notFound = require("./middlewares/notFound.middleware");
const errorHandler = require("./middlewares/errorHandler.middleware");
const authRouter = require("./routes/auth.route");
const venueRoutes = require("./routes/venue.route");
const bookingRoutes = require("./routes/booking.route");
const userRoutes = require("./routes/user.route");
const ownerRoutes = require("./routes/owner.route");
const adminRoutes = require("./routes/admin.route");
const favoriteRoutes = require("./routes/favorite.route");
const reviewRoutes = require("./routes/review.route");

const app = express();

// API docs (Swagger UI). Mounted before helmet() because its default
// Content-Security-Policy blocks the Swagger UI page on plain http hosts.
app.get("/api/v1/docs.json", (req, res) => res.json(swaggerSpec));
app.use(
  "/api/v1/docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    customSiteTitle: "El3abha API docs",
    swaggerOptions: { persistAuthorization: true, withCredentials: true },
  }),
);

app.use(helmet());

app.set("trust proxy", 3);

const allowedOrigins = [
  "https://el3abha.apidog.io",
  "http://localhost:3000",
  "http://localhost:5000",
  "https://el3abha.onrender.com",
  "http://el3abha.onrender.com",
];

const corsOptions = {
  origin: (origin, cb) => {
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
    cb(new AppError("Not allowed by CORS", 403));
  },
  credentials: true,
};

app.use(cors(corsOptions));

app.use(express.json());
app.use(cookieParser());

app.get("/api/v1/health", (req, res) => res.status(200).send("Home"));

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/venues", venueRoutes);
app.use("/api/v1/bookings", bookingRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/owners", ownerRoutes);
app.use("/api/v1/admins", adminRoutes);
app.use("/api/v1/favorites", favoriteRoutes);
app.use("/api/v1/reviews", reviewRoutes);

app.use(notFound);

app.use(errorHandler);

module.exports = app;
