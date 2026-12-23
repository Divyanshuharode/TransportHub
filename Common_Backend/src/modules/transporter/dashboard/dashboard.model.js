
const connection = require("../../../config/db.config");

// Dashboard Stats
const getDashboardStatsModel = async (transporterId) => {
    const [data] = await connection.promise().query(
        `SELECT
            (SELECT COUNT(DISTINCT ba.booking_id)
             FROM booking_assignment ba
             WHERE ba.transporter_id = ?) AS totalBookings,

            (SELECT COUNT(DISTINCT ba.booking_id)
             FROM booking_assignment ba
             WHERE ba.transporter_id = ?
             AND ba.status = 'ASSIGNED') AS pendingRequests,

            (SELECT COUNT(DISTINCT ba.booking_id)
             FROM booking_assignment ba
             JOIN bookings b ON b.booking_id = ba.booking_id
             WHERE ba.transporter_id = ?
             AND ba.status = 'ACCEPTED'
             AND b.status = 'IN_TRANSIT') AS activeTrips,

            (SELECT COUNT(*)
             FROM vehicles
             WHERE transporter_id = ?
             AND status = 'AVAILABLE'
             AND approval_status = 'APPROVED') AS availableVehicles`,
        [transporterId, transporterId, transporterId, transporterId]
    );

    return data[0];
};

// Recent Bookings
const getRecentBookingsModel = async (transporterId) => {
    const [data] = await connection.promise().query(
        `SELECT
            b.booking_id,
            b.booking_number,
            c.customer_name,
            b.pickup_location,
            b.drop_location,
            v.vehicle_number,
            b.created_at,
            b.status AS booking_status,
            ba.status AS assignment_status
        FROM booking_assignment ba
        JOIN bookings b ON b.booking_id = ba.booking_id
        JOIN customers c ON c.customer_id = b.customer_id
        LEFT JOIN vehicles v ON v.vehicle_id = b.vehicle_id
        WHERE ba.transporter_id = ?
        ORDER BY ba.created_at DESC
        LIMIT 5`,
        [transporterId]
    );

    return data;
};

module.exports = {
    getDashboardStatsModel,
    getRecentBookingsModel
};
