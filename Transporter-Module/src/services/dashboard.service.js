
import api from "./api";

// Dashboard Stats
export const getTransporterDashboardStatsApi = () =>
    api.get("/api/transporter/dashboardStats");

// Recent Bookings
export const getTransporterRecentBookingsApi = () =>
    api.get("/api/transporter/recentBookings");
