
const {
    getDashboardStatsModel,
    getRecentBookingsModel
} = require("./dashboard.model");

// Dashboard Stats
const getDashboardStats = async (req, res, next) => {
    try {
        const data = await getDashboardStatsModel(req.transporterId);

        return res.status(200).json({
            success: true,
            message: "Dashboard stats fetched successfully",
            data
        });
    } catch (error) {
        next(error);
    }
};

// Recent Bookings
const getRecentBookings = async (req, res, next) => {
    try {
        const data = await getRecentBookingsModel(req.transporterId);

        return res.status(200).json({
            success: true,
            message: "Recent bookings fetched successfully",
            data
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getDashboardStats,
    getRecentBookings
};
