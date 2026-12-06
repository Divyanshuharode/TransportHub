const express = require("express");
const { createBooking } = require("./booking.controller");
const customerAuthMiddleware = require("../../../middleware/customerAuthMiddleware");
const { validateBooking } = require("./booking.validation");

const bookingRoutes = express.Router();

bookingRoutes.post("/api/createBooking", customerAuthMiddleware, validateBooking, createBooking);

module.exports = bookingRoutes;