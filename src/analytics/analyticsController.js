const stripe = require("../config/stripe");

const getAnalytics = async (req, res) => {
  const payments = await stripe.paymentIntents.list({ limit: 10 });

  res.json({
    total: payments.data.length,
    data: payments.data,
  });
};

module.exports = { getAnalytics };