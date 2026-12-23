import { Link } from "react-router-dom";

function PublicFooter() {
    return (
        <footer className="footer">
            <div
                className="container"
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 20,
                    flexWrap: "wrap"
                }}
            >
                <div>
                    <div className="brand">TransportHub</div>
                    <p className="muted">Goods transport, made simple.</p>
                </div>

                <div style={{ display: "flex", gap: 18, flexWrap: "wrap" }}>
                    <Link to="/about">About</Link>
                    <Link to="/services">Services</Link>
                    <Link to="/contact">Contact</Link>
                    <Link to="/login">Customer Login</Link>
                </div>

                <small>
                    © {new Date().getFullYear()} TransportHub. All rights reserved.
                </small>
            </div>
        </footer>
    );
}

export default PublicFooter;
