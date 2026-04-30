const stripe = require("../config/stripe");
const retry = require("../utils/retry");
const log = require("../utils/logger");

const createPaymentIntent = async (amount, currency) => {
  return await retry(async () => {
    log("INFO", "Creating payment intent", { amount, currency });

    const payment = await stripe.paymentIntents.create({
      amount,
      currency,
      automatic_payment_methods: { enabled: true },
    });

    log("SUCCESS", "Payment created", payment.id);
    return payment;
  });
};

module.exports = { createPaymentIntent };