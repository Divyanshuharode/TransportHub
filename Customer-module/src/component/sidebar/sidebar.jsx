import { Link, useLocation, useNavigate } from "react-router-dom";
import {
    LayoutDashboard,
    Plus,
    ClipboardList,
    MapPin,
    UserRound,
    MapPinned,
    Bell,
    Settings,
    LogOut
} from "lucide-react";

import customerStore from "../../store/customer.store";
import { customerApi } from "../../services/customer.service";

const links = [
    { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { label: "Book Transport", path: "/book", icon: Plus },
    { label: "My Orders", path: "/orders", icon: ClipboardList },
    { label: "Track Booking", path: "/track/current", icon: MapPin },
    { label: "My Profile", path: "/profile", icon: UserRound },
    { label: "Addresses", path: "/addresses", icon: MapPinned },
    { label: "Notifications", path: "/notifications", icon: Bell },
    { label: "Settings", path: "/settings", icon: Settings }
];

function Sidebar() {
    const navigate = useNavigate();
    const location = useLocation();
    const logout = customerStore((state) => state.logout);

    const handleLogout = async () => {
        try {
            await customerApi.logout();
        } catch (error) {
            console.log("Logout API error:", error.message);
        }

        logout();
        navigate("/login");
    };

    return (
        <aside className="sidebar">

            {/* TransportHub Logo */}
            <Link
                className="brand"
                to="/dashboard"
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    height: 80,
                    padding: "10px 14px",
                    overflow: "hidden"
                }}
            >
                <img
                    src="/Logo.png"
                    alt="TransportHub"
                    style={{
                        maxWidth: "100%",
                        maxHeight: "100%",
                        objectFit: "contain",
                        display: "block",
                        transform: "scale(2.35)", // logo thoda bada aur crisp
                        transformOrigin: "center"
                    }}
                />
            </Link>
            {/* Navigation Links */}
            <div>
                <div className="side-label">WORKSPACE</div>

                {links.map((item) => {
                    const Icon = item.icon;

                    const active =
                        location.pathname === item.path ||
                        location.pathname.startsWith(item.path + "/") ||
                        (item.path === "/track/current" &&
                            location.pathname.startsWith("/track/"));

                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`side-link ${active ? "active" : ""}`}
                            title={item.label}
                        >
                            <span>
                                <Icon size={17} />
                            </span>

                            {item.label}
                        </Link>
                    );
                })}
            </div>

            {/* Account Section */}
            <div className="sidebar-account">
                <div className="side-label">ACCOUNT</div>

                <button
                    type="button"
                    className="side-link sidebar-logout"
                    onClick={handleLogout}
                >
                    <span>
                        <LogOut size={17} />
                    </span>

                    Sign out
                </button>
            </div>

        </aside>
    );
}

export default Sidebar;