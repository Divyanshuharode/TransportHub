
const express = require("express");
const transporterRouter = express.Router();

const {
    getDashboardStats,
    getRecentBookings
} = require("./dashboard.controller");

const { transporterAuthMiddleware } = require("../../../middleware/transporterAuthMiddleware");

transporterRouter.get(
    "/api/transporter/dashboardStats",
    transporterAuthMiddleware,
    getDashboardStats
);

transporterRouter.get(
    "/api/transporter/recentBookings",
    transporterAuthMiddleware,
    getRecentBookings
);

module.exports = transporterRouter;
