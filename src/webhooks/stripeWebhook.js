const stripe = require("../config/stripe");
const log = require("../utils/logger");

const handleWebhook = (req, res) => {
  const sig = req.headers["stripe-signature"];

  try {
    const event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );

    switch (event.type) {
      case "payment_intent.succeeded":
        log("SUCCESS", "Payment succeeded", event.data.object.id);
        break;

      case "payment_intent.payment_failed":
        log("ERROR", "Payment failed", event.data.object.id);
        break;
    }

    res.json({ received: true });
  } catch (err) {
    res.status(400).send(err.message);
  }
};

module.exports = handleWebhook;