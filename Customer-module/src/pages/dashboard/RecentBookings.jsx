import { Link } from "react-router-dom";

const statusColor = {
    PENDING: "pending",
    ASSIGNED: "assigned",
    ACCEPTED: "accepted",
    IN_TRANSIT: "in_transit",
    DELIVERED: "delivered",
    CANCELLED: "cancelled"
};

function RecentBookings({ rows, loading }) {
    return (
        <div className="card" style={{ padding: "24px 28px" }}>
            <div className="customer-recent-heading">
                <h2>Recent bookings</h2>

                <Link to="/orders" style={{ color: "var(--brand)", fontWeight: 700, fontSize: 13 }}>
                    View all →
                </Link>
            </div>

            {loading && <div className="empty">Loading...</div>}

            {!loading && rows.slice(0, 5).map((booking) => (
                <div
                    key={booking.booking_id}
                    style={{ padding: "16px 0", borderBottom: "1px solid var(--line)" }}
                >
                    <div className="customer-recent-row">
                        <div>
                            <b style={{ fontSize: 15 }}>{booking.booking_number}</b>

                            <p className="muted" style={{ margin: "4px 0 0", fontSize: 13.5 }}>
                                {booking.pickup_location} → {booking.drop_location}
                            </p>
                        </div>

                        <div className="customer-recent-actions">
                            <span
                                className={`status ${statusColor[booking.status] || ""}`}
                                style={{ textTransform: "uppercase" }}
                            >
                                {booking.status}
                            </span>

                            <Link
                                to={`/orders/${booking.booking_id}`}
                                className="btn ghost"
                                style={{ padding: "6px 14px", fontSize: 12 }}
                            >
                                Details
                            </Link>
                        </div>
                    </div>
                </div>
            ))}

            {!loading && !rows.length && (
                <div className="empty">
                    No bookings yet. Create your first transport booking.
                </div>
            )}
        </div>
    );
}

export default RecentBookings;