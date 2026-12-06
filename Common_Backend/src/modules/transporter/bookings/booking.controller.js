const { getTransportRequestsModel, updateBookingRequestModel } = require("./booking.model");

const getTransportRequests = (req, res, next) => {
    getTransportRequestsModel(req.body.transporterId, (err, data) => {
        if (err) return next(err);

        return res.status(200).json({
            success: true,
            message: "Transport requests fetched successfully",
            data
        });
    });
};


const updateBookingRequest = (req, res, next) => {
    const { assignment_id, status } = req.body;

    if (!["ACCEPTED", "REJECTED"].includes(status)) {
        return res.status(400).json({ success: false, message: "Invalid booking status" });
    }

    const data = { assignment_id, transporter_id: req.transporterId, status };

    updateBookingRequestModel(data, (err, result) => {
        if (err) {
            if (err.message === "Booking request not found or already processed") {
                return res.status(404).json({ success: false, message: err.message });
            }
            return next(err);
        }

        return res.status(200).json({
            success: true,
            message: `Booking ${status.toLowerCase()} successfully`,
            data: result
        });
    });
};

module.exports = { getTransportRequests, updateBookingRequest };