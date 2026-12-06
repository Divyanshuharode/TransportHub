const { getBookingRequestsModel, getActiveTransportersModel, assignTransporterModel } = require("./booking.model");
const generateUUID = require("../../../utility/uuid");

const getBookingRequests = (req, res, next) => {
    getBookingRequestsModel((err, data) => {
        if (err) return next(err);

        return res.status(200).json({
            success: true,
            message: "Booking requests fetched successfully",
            data
        });
    });
};

const getActiveTransporters = (req, res, next) => {
    getActiveTransportersModel((err, data) => {
        if (err) return next(err);

        return res.status(200).json({
            success: true,
            message: "Active transporters fetched successfully",
            data
        });
    });
};

const assignTransporter = (req, res, next) => {
    const assignment_id = generateUUID();
    const { booking_id, transporter_id } = req.body;

    const data = [assignment_id, booking_id, transporter_id];

    assignTransporterModel(data, (err, result) => {
        if (err) return next(err);

        return res.status(200).json({
            success: true,
            message: "Transporter assigned successfully",
            data: { assignment_id, booking_id, transporter_id }
        });
    });
};

module.exports = { getBookingRequests, getActiveTransporters, assignTransporter };