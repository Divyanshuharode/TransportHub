
const connection = require("../../../config/db.config");

const getBookingRequestsModel = (cbfn) => {
    const query = `
        SELECT 
            b.booking_id,
            b.booking_number,
            b.status,
            b.total_amount,
            b.created_at,
            c.customer_name,
            c.mobile_number,
            ba.pickup_location,
            ba.drop_location
        FROM bookings b
        JOIN customers c ON b.customer_id = c.customer_id
        JOIN booking_address ba ON b.booking_id = ba.booking_id
        ORDER BY b.created_at DESC
    `;

    connection.query(query, cbfn);
};

const getActiveTransportersModel = (cbfn) => {
    const query = `SELECT transporter_id, transporter_name, mobile_number FROM transporters WHERE account_status = 'ACTIVE'`;
    connection.query(query, cbfn);
};


const assignTransporterModel = (data, cbfn) => {
    connection.beginTransaction((err) => {
        if (err) return cbfn(err);

        const insertQuery = `INSERT INTO booking_assignment (assignment_id, booking_id, transporter_id) VALUES (?, ?, ?)`;

        connection.query(insertQuery, data, (err, result) => {
            if (err) return connection.rollback(() => cbfn(err));

            const updateQuery = `UPDATE bookings SET status = 'ASSIGNED' WHERE booking_id = ?`;

            connection.query(updateQuery, [data[1]], (err) => {
                if (err) return connection.rollback(() => cbfn(err));

                connection.commit((err) => {
                    if (err) return connection.rollback(() => cbfn(err));

                    cbfn(null, result);
                });
            });
        });
    });
};

module.exports = { getBookingRequestsModel, getActiveTransportersModel, assignTransporterModel };
