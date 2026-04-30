const stripe = require("../config/stripe");

const createCheckoutSession = async (priceId) => {
  return await stripe.checkout.sessions.create({
    mode: "subscription",
    payment_method_types: ["card"],
    line_items: [
      {
        price: priceId,
        quantity: 1,
      },
    ],
    success_url: "http://localhost:3000/success",
    cancel_url: "http://localhost:3000/cancel",
  });
};

module.exports = {
  createCheckoutSession,
};