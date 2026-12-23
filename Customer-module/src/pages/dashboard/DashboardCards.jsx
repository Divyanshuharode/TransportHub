import { LayoutGrid, RefreshCw, CheckCircle2, Clock } from "lucide-react";

function DashboardCards({ rows, loading, active, delivered, pending }) {
    const cards = [
        {
            label: "Total Bookings",
            value: rows.length,
            icon: LayoutGrid,
            color: "#087e78",
            bg: "rgba(8, 126, 120, 0.12)"
        },
        {
            label: "In Progress",
            value: active,
            icon: RefreshCw,
            color: "#2563eb",
            bg: "rgba(37, 99, 235, 0.12)"
        },
        {
            label: "Delivered",
            value: delivered,
            icon: CheckCircle2,
            color: "#16a34a",
            bg: "rgba(22, 163, 74, 0.12)"
        },
        {
            label: "Pending",
            value: pending,
            icon: Clock,
            color: "#d97706",
            bg: "rgba(217, 119, 6, 0.12)"
        }
    ];

    return (
        <div className="customer-stats-grid">
            {cards.map(({ label, value, icon: Icon, color, bg }) => (
                <div className="card customer-stat-card" key={label}>
                    <div className="customer-stat-top">
                        <span className="muted" style={{ fontSize: 13, fontWeight: 600 }}>{label}</span>

                        <div
                            className="customer-stat-icon"
                            style={{ background: bg, color }}
                        >
                            <Icon size={18} />
                        </div>
                    </div>

                    <strong className="customer-stat-value">
                        {loading ? "..." : value}
                    </strong>
                </div>
            ))}
        </div>
    );
}

export default DashboardCards;