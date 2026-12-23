import { Link } from "react-router-dom";

function PublicHeader() {
    return (
        <header className="topbar">
            <div
                className="container"
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center"
                }}
            >
                <Link className="brand" to="/">
                    Transport<span>Hub</span>
                </Link>

                <nav className="public-nav">
                    <Link to="/about">About</Link>
                    <Link to="/services">Services</Link>
                    <Link to="/contact">Contact</Link>
                    <Link className="btn ghost" to="/login">Login</Link>
                    <Link className="btn" to="/register">Get Started</Link>
                </nav>
            </div>
        </header>
    );
}

export default PublicHeader;
