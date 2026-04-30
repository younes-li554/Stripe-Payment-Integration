const service = require("./subscriptionService");

const createSubscriptionCheckout = async (req, res, next) => {
  try {
    const { priceId } = req.body;

    if (!priceId) {
      return res.status(400).json({
        success: false,
        error: "priceId is required",
      });
    }

    const session = await service.createCheckoutSession(priceId);

    res.json({
      success: true,
      url: session.url,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createSubscriptionCheckout,
};