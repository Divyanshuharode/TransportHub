import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import customerStore from "../../store/customer.store.js";
import { customerApi } from "../../services/customer.service.js";
import DashboardCards from "./DashboardCards";
import RecentBookings from "./RecentBookings";

export default function Dashboard() {
    const customer = customerStore(s => s.customer);
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        customerApi.orders()
            .then(r => setRows(r.data || []))
            .catch(e => setError(e.message))
            .finally(() => setLoading(false));
    }, []);

    const active = rows.filter(x => ["ASSIGNED", "ACCEPTED", "IN_TRANSIT"].includes(x.status)).length;
    const delivered = rows.filter(x => x.status === "DELIVERED").length;
    const pending = rows.filter(x => ["PENDING", "ASSIGNED"].includes(x.status)).length;

    return (
        <>
            <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 24 }}>

                <div className="page-head" style={{ margin: 0 }}>
                    <div>
                        <div className="eyebrow">OVERVIEW</div>
                        <h1 style={{ fontSize: 28, margin: "4px 0 8px", fontWeight: 800 }}>Dashboard</h1>
                        <p className="muted" style={{ margin: 0 }}>Your transport activity at a glance.</p>
                    </div>
                    <Link className="btn" to="/book">＋ New Booking</Link>
                </div>

                {error && <div className="notice">{error}</div>}
                <DashboardCards rows={rows} loading={loading} active={active} delivered={delivered} pending={pending} />

                <RecentBookings rows={rows} loading={loading} />

                <div style={{ background: "linear-gradient(135deg, #087e78, #075e59)", borderRadius: 16, padding: "24px 28px", color: "white", marginTop: 8 }}>
                    <h2 style={{ margin: "0 0 8px", fontSize: 20, fontWeight: 700 }}>
                        Welcome{customer?.customer_name ? `, ${customer.customer_name}` : " to TransportHub"} 👋
                    </h2>
                    <p style={{ margin: 0, fontSize: 14, color: "#b2e3df" }}>
                        Create a booking, monitor its status and manage your saved addresses from this portal.
                    </p>
                </div>
            </div>
        </>
    );
}