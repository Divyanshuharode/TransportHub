
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    ArrowRight,
    Truck,
    Activity,
    Zap,
    ShieldCheck,
    Box,
    RefreshCw,
    MapPin,
    CalendarDays,
    AlertCircle
} from "lucide-react";

import DashboardCards from "./DashboardCards";
8
import {
    getTransporterDashboardStatsApi,
    getTransporterRecentBookingsApi
} from "../../services/dashboard.service";

function Dashboard() {
    const [stats, setStats] = useState({
        totalBookings: 0,
        pendingRequests: 0,
        activeTrips: 0,
        availableVehicles: 0
    });

    const [recentBookings, setRecentBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const getDashboardData = async () => {
        setLoading(true);
        setError("");

        try {
            const [statsResponse, bookingsResponse] = await Promise.all([
                getTransporterDashboardStatsApi(),
                getTransporterRecentBookingsApi()
            ]);

            setStats(statsResponse.data.data || {});
            setRecentBookings(bookingsResponse.data.data || []);

        } catch (error) {
            console.error("Dashboard Error:", error);

            setError(
                error.response?.data?.message ||
                "Unable to refresh dashboard data."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getDashboardData();
    }, []);

    const getStatusStyle = (status) => {
        const styles = {
            PENDING: "bg-amber-500/10 text-amber-400 border-amber-500/20",
            ASSIGNED: "bg-blue-500/10 text-blue-400 border-blue-500/20",
            ACCEPTED: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
            IN_TRANSIT: "bg-violet-500/10 text-violet-400 border-violet-500/20",
            DELIVERED: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
            CANCELLED: "bg-red-500/10 text-red-400 border-red-500/20"
        };

        return styles[status] || "bg-slate-500/10 text-slate-400 border-slate-500/20";
    };

    const formatDate = (date) => {
        if (!date) return "—";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    return (
        <div className="relative min-h-full overflow-hidden bg-[#070a13] p-3 sm:p-4 lg:p-5">

            {/* Background */}
            <div className="pointer-events-none absolute top-0 left-1/4 h-64 w-64 rounded-full bg-teal-500/[0.06] blur-[100px]" />
            <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-blue-500/[0.06] blur-[100px]" />

            <div className="relative z-10 space-y-5">

                {/* Welcome Banner */}
                <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-r from-[#111c30] to-[#09101d] p-4 shadow-xl sm:p-5">

                    <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 rounded-full bg-teal-500/[0.07] blur-[60px]" />

                    <div className="relative flex items-center justify-between gap-4">

                        <div className="min-w-0">
                            <div className="inline-flex items-center gap-1.5 rounded-full border border-teal-400/20 bg-teal-400/[0.08] px-2.5 py-1">
                                <ShieldCheck size={11} className="text-teal-400" />
                                <span className="text-[9px] font-bold uppercase tracking-wider text-teal-300">
                                    TransportHub · Partner
                                </span>
                            </div>

                            <h1 className="mt-3 flex flex-wrap items-center gap-2 text-xl font-bold text-white sm:text-2xl">
                                Welcome back, Transporter
                                <Zap size={17} className="text-teal-400" />
                            </h1>

                            <p className="mt-1.5 text-xs text-slate-400">
                                Manage your bookings, vehicles and transport requests.
                            </p>

                            <div className="mt-4 flex flex-wrap items-center gap-2">
                                <Link
                                    to="/transporter/bookings"
                                    className="flex items-center gap-1.5 rounded-lg bg-teal-500 px-3.5 py-2 text-xs font-bold text-[#06111a] transition hover:bg-teal-400"
                                >
                                    View Bookings
                                    <ArrowRight size={14} />
                                </Link>

                                <button
                                    onClick={getDashboardData}
                                    disabled={loading}
                                    className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-slate-300 transition hover:bg-white/[0.08] disabled:opacity-50"
                                >
                                    <RefreshCw size={13} className={loading ? "animate-spin" : ""} />
                                    Refresh
                                </button>
                            </div>
                        </div>

                        <div className="hidden h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-teal-400/20 bg-teal-400/[0.05] text-teal-400 sm:flex">
                            <Truck size={40} strokeWidth={1.4} />
                        </div>

                    </div>
                </div>

                {/* Statistics Heading */}
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-base font-bold text-white">
                            Business Overview
                        </h2>
                        <p className="mt-0.5 text-[11px] text-slate-500">
                            Your transport business statistics
                        </p>
                    </div>

                    <span className="flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/[0.06] px-2.5 py-1 text-[9px] font-semibold text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        Dashboard
                    </span>
                </div>

                {/* Error */}
                {error && (
                    <div className="flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/[0.07] p-3 text-xs text-red-400">
                        <AlertCircle size={16} />
                        <span>{error}</span>
                        <button
                            onClick={getDashboardData}
                            className="ml-auto font-bold underline"
                        >
                            Retry
                        </button>
                    </div>
                )}

                {/* Dashboard Cards */}
                {loading ? (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                        {[1, 2, 3, 4].map((item) => (
                            <div
                                key={item}
                                className="h-28 animate-pulse rounded-xl border border-white/5 bg-[#0d1425]"
                            />
                        ))}
                    </div>
                ) : (
                    <DashboardCards stats={stats} />
                )}

                {/* Quick Actions */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

                    <Link
                        to="/transporter/bookings"
                        className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-[#0d1425] p-3 transition hover:border-teal-400/30"
                    >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-500/10 text-teal-400">
                            <Activity size={17} />
                        </div>
                        <div>
                            <h3 className="text-xs font-bold text-white">Bookings</h3>
                            <p className="mt-0.5 text-[10px] text-slate-500">Manage requests</p>
                        </div>
                        <ArrowRight size={14} className="ml-auto text-slate-500" />
                    </Link>

                    <Link
                        to="/transporter/vehicles"
                        className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-[#0d1425] p-3 transition hover:border-blue-400/30"
                    >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                            <Truck size={17} />
                        </div>
                        <div>
                            <h3 className="text-xs font-bold text-white">Vehicles</h3>
                            <p className="mt-0.5 text-[10px] text-slate-500">Manage your fleet</p>
                        </div>
                        <ArrowRight size={14} className="ml-auto text-slate-500" />
                    </Link>

                    <Link
                        to="/transporter/drivers"
                        className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-[#0d1425] p-3 transition hover:border-amber-400/30"
                    >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400">
                            <Truck size={17} />
                        </div>
                        <div>
                            <h3 className="text-xs font-bold text-white">Drivers</h3>
                            <p className="mt-0.5 text-[10px] text-slate-500">Manage your drivers</p>
                        </div>
                        <ArrowRight size={14} className="ml-auto text-slate-500" />
                    </Link>

                </div>

                {/* Recent Bookings */}
                <div className="overflow-hidden rounded-xl border border-white/[0.07] bg-[#0d1425] shadow-xl">

                    <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] px-4 py-3">
                        <div>
                            <h2 className="flex items-center gap-2 text-sm font-bold text-white">
                                <Activity size={16} className="text-teal-400" />
                                Recent Bookings
                            </h2>
                            <p className="mt-0.5 text-[10px] text-slate-500">
                                Latest assigned transport bookings
                            </p>
                        </div>

                        <Link
                            to="/transporter/bookings"
                            className="flex items-center gap-1 text-[11px] font-semibold text-teal-400 hover:text-teal-300"
                        >
                            View All
                            <ArrowRight size={13} />
                        </Link>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[750px] text-left text-xs">

                            <thead className="bg-[#080e19] text-[10px] uppercase tracking-wider text-slate-500">
                                <tr>
                                    {["Booking ID", "Customer", "Route", "Vehicle", "Date", "Status"].map((title) => (
                                        <th key={title} className="border-b border-white/[0.05] px-4 py-3 font-bold">
                                            {title}
                                        </th>
                                    ))}
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-white/[0.05]">

                                {loading ? (
                                    <tr>
                                        <td colSpan={6} className="px-4 py-10 text-center text-slate-500">
                                            Loading bookings...
                                        </td>
                                    </tr>
                                ) : recentBookings.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="px-4 py-10 text-center">
                                            <Box size={26} className="mx-auto text-slate-600" />
                                            <p className="mt-2 text-xs font-semibold text-slate-300">
                                                No recent bookings
                                            </p>
                                            <p className="mt-1 text-[10px] text-slate-500">
                                                Your assigned bookings will appear here.
                                            </p>
                                        </td>
                                    </tr>
                                ) : (
                                    recentBookings.map((booking) => (
                                        <tr
                                            key={booking.booking_id}
                                            className="transition hover:bg-white/[0.02]"
                                        >
                                            <td className="px-4 py-3 font-semibold text-teal-400">
                                                {booking.booking_number}
                                            </td>

                                            <td className="px-4 py-3 text-slate-300">
                                                {booking.customer_name}
                                            </td>

                                            <td className="max-w-[200px] px-4 py-3">
                                                <div className="flex items-start gap-1.5">
                                                    <MapPin size={13} className="mt-0.5 shrink-0 text-teal-400" />
                                                    <div>
                                                        <p className="truncate text-slate-300">
                                                            {booking.pickup_location}
                                                        </p>
                                                        <p className="mt-0.5 truncate text-[10px] text-slate-500">
                                                            To: {booking.drop_location}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="px-4 py-3 text-slate-300">
                                                {booking.vehicle_number || "Not Assigned"}
                                            </td>

                                            <td className="px-4 py-3 whitespace-nowrap text-slate-400">
                                                <span className="flex items-center gap-1.5">
                                                    <CalendarDays size={12} />
                                                    {formatDate(booking.created_at)}
                                                </span>
                                            </td>

                                            <td className="px-4 py-3">
                                                <span className={`inline-flex whitespace-nowrap rounded-full border px-2 py-1 text-[9px] font-bold ${getStatusStyle(booking.booking_status)}`}>
                                                    {booking.booking_status?.replaceAll("_", " ")}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                )}

                            </tbody>
                        </table>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/[0.05] px-4 py-2.5">
                        <p className="text-[10px] text-slate-500">
                            Showing latest {recentBookings.length} bookings
                        </p>

                        <Link
                            to="/transporter/bookings"
                            className="text-[10px] font-semibold text-teal-400 hover:text-teal-300"
                        >
                            Manage Bookings →
                        </Link>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pb-1 text-[10px] text-slate-600">
                    <span>TransportHub · Partner Dashboard</span>
                    <span>Manage smarter. Transport better.</span>
                </div>

            </div>
        </div>
    );
}

export default Dashboard;
