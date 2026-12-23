import { useEffect } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "../component/sidebar/sidebar";
import CustomerNavbar from "../component/navbar/Navbar";
import { customerApi } from "../services/customer.service";
import customerStore from "../store/customer.store";

function CustomerLayout() {
    const setProfileImage = customerStore((state) => state.setProfileImage);

    // Get the latest profile image when the customer area opens.
    useEffect(() => {
        customerApi.profile()
            .then((response) => {
                const image = response.data?.profile_image;

                if (image) {
                    setProfileImage(image);
                }
            })
            .catch((error) => {
                console.log("Profile image fetch error:", error.message);
            });
    }, [setProfileImage]);

    return (
        <div className="app-shell">
            <Sidebar />

            <main className="shell-main">
                <CustomerNavbar />

                <div className="app-content">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}

export default CustomerLayout;
