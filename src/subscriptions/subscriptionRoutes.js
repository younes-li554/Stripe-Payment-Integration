const express = require("express");
const router = express.Router();

const controller = require("./subscriptionController");

router.post("/checkout", controller.createSubscriptionCheckout);

module.exports = router;