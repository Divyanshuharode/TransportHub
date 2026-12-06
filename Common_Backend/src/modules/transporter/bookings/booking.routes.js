const express = require("express");
const { getTransportRequests, updateBookingRequest } = require("./booking.controller");
const { transporterAuthMiddleware } = require("../../../middleware/transporterAuthMiddleware");
const { validateBookingRequest } = require("./booking.validation");

const bookingRoutes = express.Router();

bookingRoutes.post("/api/transporter/transportRequests", getTransportRequests);
bookingRoutes.patch("/api/transporter/updateBookingRequest", transporterAuthMiddleware, validateBookingRequest, updateBookingRequest);
module.exports = bookingRoutes;