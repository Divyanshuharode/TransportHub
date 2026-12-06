const connection = require("../../../config/db.config");

const getTransportRequestsModel = (transporter_id, cbfn) => {
    const query = `
        SELECT 
            ba.assignment_id,
            b.booking_id,
            b.booking_number,
            b.status,
            b.total_amount,
            b.created_at,
            c.customer_name,
            c.mobile_number,
            ad.pickup_location,
            ad.drop_location
        FROM booking_assignment ba
        JOIN bookings b ON ba.booking_id = b.booking_id
        JOIN customers c ON b.customer_id = c.customer_id
        JOIN booking_address ad ON b.booking_id = ad.booking_id
        WHERE ba.transporter_id = ?
        AND ba.status = 'ASSIGNED'
        AND b.status = 'ASSIGNED'
        ORDER BY ba.created_at DESC
    `;

    connection.query(query, [transporter_id], cbfn);
};

const updateBookingRequestModel = (data, cbfn) => {
    const { assignment_id, transporter_id, status } = data;

    connection.beginTransaction((err) => {
        if (err) return cbfn(err);

        const checkQuery = `SELECT booking_id FROM booking_assignment WHERE assignment_id = ? AND transporter_id = ? AND status = 'ASSIGNED' FOR UPDATE`;

        connection.query(checkQuery, [assignment_id, transporter_id], (err, result) => {
            if (err) return connection.rollback(() => cbfn(err));

            if (!result.length) {
                return connection.rollback(() => cbfn(new Error("Booking request not found or already processed")));
            }

            const booking_id = result[0].booking_id;
            const updateQuery = `UPDATE booking_assignment SET status = ? WHERE assignment_id = ?`;

            connection.query(updateQuery, [status, assignment_id], (err) => {
                if (err) return connection.rollback(() => cbfn(err));

                if (status === "ACCEPTED") {
                    connection.query(`UPDATE bookings SET status = 'ACCEPTED' WHERE booking_id = ? AND status = 'ASSIGNED'`, [booking_id], (err) => {
                        if (err) return connection.rollback(() => cbfn(err));

                        connection.commit((err) => {
                            if (err) return connection.rollback(() => cbfn(err));
                            cbfn(null, { booking_id, status });
                        });
                    });
                } else {
                    connection.commit((err) => {
                        if (err) return connection.rollback(() => cbfn(err));
                        cbfn(null, { booking_id, status });
                    });
                }
            });
        });
    });
};

module.exports = { getTransportRequestsModel, updateBookingRequestModel };