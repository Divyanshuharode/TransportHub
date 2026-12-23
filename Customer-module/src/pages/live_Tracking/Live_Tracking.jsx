import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { customerApi } from "../../services/customer.service";

function Live_Tracking() {
    const { id } = useParams();

    const [data, setData] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        if (id && id !== "current") {
            customerApi.order(id)
                .then((response) => setData(response.data))
                .catch((error) => setError(error.message));
        }
    }, [id]);

    return (
        <>
            <div className="page-head">
                <div>
                    <div className="eyebrow">SHIPMENT TRACKING</div>
                    <h1>Track booking</h1>
                    <p className="muted">
                        Follow the status updates for your shipment.
                    </p>
                </div>
            </div>

            <div className="card">
                {data ? (
                    <>
                        <div className="tracking-heading">
                            <div>
                                <div className="muted">Booking reference</div>
                                <h2>{data.booking_number || id}</h2>
                            </div>

                            <span className="status">
                                {data.status || data.booking_status}
                            </span>
                        </div>

                        <div className="timeline">
                            {(data.status_history || []).map((item, index) => (
                                <div className="timeline-item" key={index}>
                                    <b>{item.status}</b>

                                    <div className="muted">
                                        {item.created_at
                                            ? new Date(item.created_at).toLocaleString()
                                            : ""}
                                    </div>

                                    <small>
                                        {item.description || "Booking status updated"}
                                    </small>
                                </div>
                            ))}
                        </div>

                        {!data.status_history?.length && (
                            <div className="notice">
                                Status history will appear here once the booking history
                                API is connected.
                            </div>
                        )}
                    </>
                ) : (
                    <div className="empty">
                        {id === "current"
                            ? "Open a booking from My Orders to track it."
                            : error || "Loading tracking details..."}
                    </div>
                )}
            </div>
        </>
    );
}

export default Live_Tracking;
