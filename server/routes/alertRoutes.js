const express =
require("express");

const router =
express.Router();

const protect =
require("../middleware/authMiddleware");

const {
getExpiryAlerts
} =
require("../controllers/alertController");

router.get(
"/expiry",
protect,
getExpiryAlerts
);

module.exports =
router;
