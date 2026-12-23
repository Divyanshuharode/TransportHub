import api from "./api";

// Customer registration and login
export const customerApi = {
    register: (data) => api.post("/api/registerCustomer", data),
    login: (data) => api.post("/api/loginCustomer", data),
    logout: () => api.post("/api/customer/logout"),

    // Password reset
    forgotPassword: (email) =>
        api.post("/api/customer/forgot-password", { email }),

    resetPassword: (data) =>
        api.post("/api/customer/reset-password", data),

    // Public contact form
    contact: (data) => api.post("/api/contact", data),

    // Booking
    createBooking: (data) => api.post("/api/createBooking", data),
    orders: () => api.get("/api/customer/bookings"),
    order: (id) => api.get(`/api/customer/bookings/${id}`),
    cancelOrder: (id) =>
        api.patch(`/api/customer/bookings/${id}/cancel`),

    // Profile
    profile: () => api.get("/api/customer/profile"),
    updateProfile: (data) =>
        api.put("/api/customer/profile", data),
    uploadProfileImage: (data) =>
        api.put("/api/customer/profile/image", data),

    // Saved addresses
    addresses: () => api.get("/api/customer/addresses"),
    addAddress: (data) =>
        api.post("/api/customer/addresses", data),
    updateAddress: (id, data) =>
        api.put(`/api/customer/addresses/${id}`, data),
    deleteAddress: (id) =>
        api.delete(`/api/customer/addresses/${id}`),

    // Notifications
    notifications: () => api.get("/api/customer/notifications"),
    markNotificationRead: (id) =>
        api.patch(`/api/customer/notifications/${id}/read`)
};
