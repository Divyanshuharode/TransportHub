import { Navigate, Outlet } from "react-router-dom";
import customerStore from "../store/customer.store";

function ProtectedRoute() {
    const isAuthenticated = customerStore((state) => state.isAuthenticated);

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}

export default ProtectedRoute;
