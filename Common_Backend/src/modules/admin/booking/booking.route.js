const express = require("express");
const { getBookingRequests, getActiveTransporters, assignTransporter } = require("./booking.controller");
// const adminAuthMiddleware = require("../auth/auth.middleware");

const bookingRoutes = express.Router();

bookingRoutes.get("/api/admin/bookingRequests", getBookingRequests);
bookingRoutes.get("/api/admin/activeTransporters", getActiveTransporters);
bookingRoutes.post("/api/admin/assignTransporter", assignTransporter);

module.exports = bookingRoutes;