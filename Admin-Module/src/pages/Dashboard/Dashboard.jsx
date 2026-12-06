import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Truck, Activity, ShieldCheck, Zap } from "lucide-react";

import DashboardCards from "../../components/cards/DashboardCards";
import BookingChart from "./BookingChart";
import BookingStatus from "./BookingStatus";

import { getTransporterCount, totalCustomersApi } from "../../services/dashboard.service";

function Dashboard() {
    const [transporterCount, setTransporterCount] = useState(0);
    const [customerCount, setCustomerCount] = useState(0);

    useEffect(() => {
        getTrans();
    }, []);

    const getTrans = async () => {
        try {
            const transporterCount = await getTransporterCount();
            setTransporterCount(transporterCount.data.data[0]?.totalTransporters || 0);

            const totaltotalCustomers = await totalCustomersApi();
            setCustomerCount(totaltotalCustomers.data.data[0]?.totalTransporters || 0);

        } catch (err) {
            console.log(err);
        }
    };

    return (
        // Dark background with subtle grid pattern
        <div className="relative min-h-full bg-[#070a13] p-4 sm:p-6 lg:p-8 overflow-hidden">

            {/* Ambient Background Glow */}
            <div className="pointer-events-none absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full" />
            <div className="pointer-events-none absolute bottom-0 right-1/4 w-96 h-96 bg-teal-500/10 blur-[120px] rounded-full" />

            <div className="relative z-10">

                {/* Hero Banner */}
                <div className="mb-6 relative flex flex-wrap items-center justify-between gap-4 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-r from-[#0a0f1c] via-[#0d1425] to-[#0a0f1c] px-5 py-6 shadow-2xl sm:px-6">
                    {/* Banner Glow Effect */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-500 via-blue-500 to-transparent opacity-50" />

                    <div className="relative z-10">
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-teal-400 flex items-center gap-1.5">
                            <ShieldCheck size={12} /> TransportHub · Admin
                        </p>
                        <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
                            Welcome back, Admin
                            <Zap size={20} className="text-teal-400 fill-teal-400/20" />
                        </h1>
                        <p className="mt-2 text-sm text-slate-400 max-w-lg">
                            Manage bookings, customers, and transport partners from one central command.
                        </p>
                    </div>

                    <div className="relative z-10 flex items-center gap-4">
                        <div className="hidden h-12 w-12 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-teal-400 shadow-inner sm:flex">
                            <Truck size={22} />
                        </div>
                        <Link
                            to="/admin/bookings"
                            className="group flex items-center gap-2 rounded-xl bg-teal-500 px-4 py-2.5 text-sm font-bold text-[#070a13] shadow-[0_0_20px_rgba(20,184,166,0.4)] transition-all hover:bg-teal-400 hover:shadow-[0_0_30px_rgba(20,184,166,0.6)]"
                        >
                            View Bookings
                            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                        </Link>
                    </div>
                </div>

                {/* Stats Cards Component */}
                <div className="mt-6">
                    <DashboardCards transporterCount={transporterCount} />
                </div>

                {/* Charts Section */}
                <div className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-5">
                    {/* Chart Container with Glass Effect */}
                    <div className="xl:col-span-3 rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl">
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="text-lg font-bold text-white flex items-center gap-2">
                                <Activity size={18} className="text-teal-400" /> Booking Analytics
                            </h2>
                        </div>
                        <div className="h-full">
                            <BookingChart />
                        </div>
                    </div>

                    {/* Status Container with Glass Effect */}
                    <div className="xl:col-span-2 rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl">
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="text-lg font-bold text-white">Booking Status</h2>
                        </div>
                        <div>
                            <BookingStatus />
                        </div>
                    </div>
                </div>

                {/* Recent Bookings Table */}
                <div className="mt-6 overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 shadow-2xl backdrop-blur-xl">

                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 px-6 py-5">
                        <div>
                            <h2 className="text-lg font-bold text-white">Recent Bookings</h2>
                            <p className="mt-1 text-xs text-slate-400">Latest transport requests</p>
                        </div>
                        <Link
                            to="/admin/bookings"
                            className="group flex items-center gap-1 text-sm font-semibold text-teal-400 transition-colors hover:text-teal-300"
                        >
                            View all bookings
                            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                        </Link>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[680px] text-left text-sm">
                            <thead className="bg-[#050810] text-[11px] uppercase tracking-widest text-slate-500">
                                <tr>
                                    {["Booking ID", "Customer", "Route", "Vehicle", "Date", "Status"].map((title) => (
                                        <th key={title} className="px-6 py-4 font-bold border-b border-white/5">{title}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                <tr>
                                    <td colSpan={6} className="px-5 py-12 text-center text-sm text-slate-500">
                                        <div className="flex flex-col items-center gap-3">
                                            <div className="grid h-12 w-12 place-items-center rounded-full bg-slate-800/50 border border-white/5">
                                                <Truck size={20} className="text-slate-500" />
                                            </div>
                                            <p>Booking data will appear here when the booking API is connected.</p>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Dashboard;