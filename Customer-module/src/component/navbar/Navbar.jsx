
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    ChevronDown,
    User,
    Settings,
    Bell,
    LogOut
} from "lucide-react";

import customerStore from "../../store/customer.store";
import { customerApi } from "../../services/customer.service";

function CustomerNavbar() {
    const navigate = useNavigate();

    const customer = customerStore((state) => state.customer);
    const logout = customerStore((state) => state.logout);

    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef(null);

    // Close profile menu when clicking outside.
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setMenuOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    // Logout customer.
    const handleLogout = async () => {
        try {
            await customerApi.logout();
        } catch (error) {
            console.log("Logout API error:", error.message);
        }

        logout();
        navigate("/login");
    };

    // Customer initials.
    const initials =
        customer?.customer_name
            ?.split(" ")
            .map((name) => name[0])
            .join("")
            .slice(0, 2)
            .toUpperCase() || "C";

    return (
        <header className="app-header">

            {/* Logo and Welcome */}
            <div style={{ display: "flex", alignItems: "center", gap: 15 }}>

                <div>
                    <div style={{
                        fontWeight: 800,
                        fontSize: 18,
                        color: "var(--ink)"
                    }}>
                        Welcome
                        {customer?.customer_name
                            ? `, ${customer.customer_name}`
                            : " back"} 👋
                    </div>
                </div>

            </div>

            {/* Profile Section */}
            <div className="customer-header-right">

                <span className="pill">Customer</span>

                <div className="profile-wrap" ref={menuRef}>

                    <button
                        type="button"
                        className="profile-btn"
                        onClick={() => setMenuOpen((open) => !open)}
                    >
                        <div className="avatar">
                            {customer?.profile_image ? (
                                <img
                                    src={customer.profile_image}
                                    alt="Profile"
                                />
                            ) : (
                                initials
                            )}
                        </div>

                        <span className="profile-name">
                            {customer?.customer_name?.split(" ")[0] || "Account"}
                        </span>

                        <ChevronDown size={14} />
                    </button>

                    {menuOpen && (
                        <div className="dropdown">

                            <Link to="/profile" onClick={() => setMenuOpen(false)}>
                                <User size={16} /> My Profile
                            </Link>

                            <Link to="/settings" onClick={() => setMenuOpen(false)}>
                                <Settings size={16} /> Settings
                            </Link>

                            <Link to="/notifications" onClick={() => setMenuOpen(false)}>
                                <Bell size={16} /> Notifications
                            </Link>

                            <hr />

                            <button
                                type="button"
                                className="danger"
                                onClick={handleLogout}
                            >
                                <LogOut size={16} /> Sign out
                            </button>

                        </div>
                    )}

                </div>
            </div>

        </header>
    );
}

export default CustomerNavbar;
