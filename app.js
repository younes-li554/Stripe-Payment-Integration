require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const paymentRoutes = require("./src/routes/paymentRoutes");
const subscriptionRoutes = require("./src/subscriptions/subscriptionRoutes");
const analyticsRoutes = require("./src/analytics/analyticsRoutes");
const stripeWebhook = require("./src/webhooks/stripeWebhook");
const errorMiddleware = require("./src/middlewares/errorMiddleware");

const app = express();

app.use(cors());
app.use(helmet());

app.post(
  "/webhook",
  express.raw({ type: "application/json" }),
  stripeWebhook
);

app.use(express.json());

app.use("/api/payments", paymentRoutes);
app.use("/api/subscriptions", subscriptionRoutes);
app.use("/api/analytics", analyticsRoutes);

app.use(errorMiddleware);

module.exports = app;