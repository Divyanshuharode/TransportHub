import axios from "axios";

// Common connection for all Customer APIs
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",
    withCredentials: true
});

// Return the backend response body and show a readable error message.
api.interceptors.response.use(
    (response) => response.data,
    (error) => {
        const message =
            error.response?.data?.message ||
            error.message ||
            "Something went wrong. Please try again.";

        return Promise.reject(new Error(message));
    }
);

export default api;
