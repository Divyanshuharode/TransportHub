import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import LandingPage from "../pages/LandingPage";
import About from "../pages/about/About";
import Services from "../pages/services/Services";
import Contact from "../pages/contact/Contact";

import Login from "../pages/login/Login";
import SignUp from "../pages/login/SignUp";
import ForgotPassword from "../pages/login/ForgotPassword";
import ResetPassword from "../pages/login/ResetPassword";

import ProtectedRoute from "./ProtectedRoute";
import CustomerLayout from "../layouts/CustomerLayout";

import Dashboard from "../pages/dashboard/Dashboard";
import BookTransport from "../pages/book/BookTransport";
import Orders from "../pages/orders/Orders";
import OrderDetails from "../pages/orders/OrderDetails";
import Live_Tracking from "../pages/live_Tracking/Live_Tracking";
import Profile from "../pages/profile/Profile";
import Addresses from "../pages/addresses/Addresses";
import Notifications from "../pages/notifications/Notifications";
import Settings from "../pages/settings/Settings";

function CustomerRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Public pages */}
                <Route path="/" element={<LandingPage />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/contact" element={<Contact />} />

                {/* Login and account pages */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<SignUp />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/reset-password" element={<ResetPassword />} />

                {/* Only logged-in customers can open these pages */}
                <Route element={<ProtectedRoute />}>
                    <Route element={<CustomerLayout />}>
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/book" element={<BookTransport />} />
                        <Route path="/orders" element={<Orders />} />
                        <Route path="/orders/:id" element={<OrderDetails />} />
                        <Route path="/track/:id" element={<Live_Tracking />} />
                        <Route path="/profile" element={<Profile />} />
                        <Route path="/addresses" element={<Addresses />} />
                        <Route path="/notifications" element={<Notifications />} />
                        <Route path="/settings" element={<Settings />} />
                    </Route>
                </Route>

                {/* Unknown URL goes to home page */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
}

export default CustomerRoutes;
