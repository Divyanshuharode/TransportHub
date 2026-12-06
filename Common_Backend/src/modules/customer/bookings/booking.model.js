
const connection = require("../../../config/db.config");

const createBookingModel = (data, cbfn) => {
    connection.beginTransaction((err) => {
        if (err) return cbfn(err);

        const bookingQuery = `INSERT INTO bookings (booking_id, customer_id, booking_number) VALUES (?, ?, ?)`;

        connection.query(bookingQuery, data.booking, (err, result) => {
            if (err) {
                return connection.rollback(() => cbfn(err));
            }

            const addressQuery = `INSERT INTO booking_address (address_id, booking_id, pickup_location, drop_location) VALUES (?, ?, ?, ?)`;

            connection.query(addressQuery, data.address, (err, result) => {
                if (err) {
                    return connection.rollback(() => cbfn(err));
                }

                connection.commit((err) => {
                    if (err) {
                        return connection.rollback(() => cbfn(err));
                    }

                    cbfn(null, result);
                });
            });
        });
    });
};

module.exports = { createBookingModel };
