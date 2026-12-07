
const connection = require("../../../config/db.config");

const createBookingModel = async (data) => {

    const conn = await connection.promise().getConnection();

    try {

        await conn.beginTransaction();

        await conn.query(
            `INSERT INTO bookings
            (
                booking_id,
                customer_id,
                booking_number,
                pickup_location,
                drop_location
            )
            VALUES (?, ?, ?, ?, ?)`,
            data
        );

        await conn.commit();

        return true;

    } catch (error) {

        await conn.rollback();
        throw error;

    } finally {

        conn.release();

    }
};

module.exports = { createBookingModel };
