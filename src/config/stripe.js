const Stripe = require("stripe");

const stripe = new Stripe(process.env.STRIPE_KEY, {
  timeout: 10000,
});

module.exports = stripe;