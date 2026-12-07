
const generateUUID = require("../../../utility/uuid");
const { createBookingModel } = require("./booking.model");

const createBooking = async (req, res, next) => {

    try {
        const booking_id = generateUUID();
        const booking_number = "TH-" + Date.now();

        const data = [
            booking_id,
            req.customerId,
            booking_number,
            req.body.pickup_location,
            req.body.drop_location
        ];

        await createBookingModel(data);

        return res.status(201).json({
            success: true,
            message: "Booking created successfully",
            data: {
                booking_id,
                booking_number,
                status: "PENDING"
            }
        });

    } catch (err) {
        return next(err);
    }
};

module.exports = { createBooking };
