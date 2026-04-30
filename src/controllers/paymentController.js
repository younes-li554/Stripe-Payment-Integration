const StripeService = require("../services/StripeService");

const createPayment = async (req, res, next) => {
  try {
    const { amount, currency } = req.body;

    if (!amount || !currency) {
      return res.status(400).json({ error: "Amount and currency required" });
    }

    const paymentIntent = await StripeService.createPaymentIntent(
      amount,
      currency
    );

    res.json({
      success: true,
      clientSecret: paymentIntent.client_secret,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createPayment,
};