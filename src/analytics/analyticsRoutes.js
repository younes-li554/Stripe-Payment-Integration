const express = require("express");
const router = express.Router();

const controller = require("./analyticsController");

router.get("/", controller.getAnalytics);

module.exports = router;