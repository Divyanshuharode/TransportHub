import { useState } from "react";
import { Link } from "react-router-dom";

import { customerApi } from "../../services/customer.service";

function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [sent, setSent] = useState(false);
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    const submit = async (event) => {
        event.preventDefault();

        setBusy(true);
        setError("");

        try {
            await customerApi.forgotPassword(email);
            setSent(true);
        } catch (error) {
            setError(error.message);
        } finally {
            setBusy(false);
        }
    };

    return (
        <div className="auth-wrap">
            <aside className="auth-aside">
                <Link className="brand" to="/" style={{ color: "white" }}>
                    TransportHub
                </Link>

                <div>
                    <div className="eyebrow" style={{ color: "#9be4dc" }}>
                        ACCOUNT RECOVERY
                    </div>

                    <h1 style={{ fontSize: 42 }}>
                        Let's get you back on the road.
                    </h1>

                    <p style={{ color: "#d4e7e6" }}>
                        Recover access to your customer account.
                    </p>
                </div>

                <small>© TransportHub</small>
            </aside>

            <main className="auth-main">
                <div className="auth-box">
                    <div className="eyebrow">FORGOT PASSWORD</div>
                    <h1 style={{ fontSize: 30 }}>Reset your password</h1>

                    <p className="muted">
                        Enter your account email to request a password reset.
                    </p>

                    {sent ? (
                        <div className="notice success">
                            If your email is registered, a password reset link has been sent.
                            Check your inbox.
                        </div>
                    ) : (
                        <form onSubmit={submit}>
                            {error && <div className="notice">{error}</div>}

                            <div className="field">
                                <label>Email address</label>
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(event) => setEmail(event.target.value)}
                                    placeholder="you@example.com"
                                />
                            </div>

                            <button
                                className="btn"
                                disabled={busy}
                                style={{ width: "100%" }}
                            >
                                {busy ? "Sending..." : "Request reset"}
                            </button>
                        </form>
                    )}

                    <p style={{ marginTop: 20 }}>
                        <Link to="/login" className="muted">
                            ← Back to login
                        </Link>
                    </p>
                </div>
            </main>
        </div>
    );
}

export default ForgotPassword;
