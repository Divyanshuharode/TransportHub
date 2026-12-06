import { useState, useEffect } from "react";
import DataTable from "react-data-table-component";
import { Truck, Clock, CheckCircle, XCircle, Eye, FileText, ArrowRight } from "lucide-react";

// 🔥 Dark Theme Table Styles
const tableStyles = {
    table: { style: { backgroundColor: "transparent" } },
    headRow: {
        style: {
            backgroundColor: "#050810",
            borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
            minHeight: "48px"
        }
    },
    headCells: {
        style: {
            color: "#94a3b8",
            fontSize: "11px",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.1em"
        }
    },
    rows: {
        style: {
            backgroundColor: "transparent",
            color: "#cbd5e1",
            fontSize: "13px",
            minHeight: "62px",
            borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
            "&:hover": {
                backgroundColor: "rgba(255, 255, 255, 0.02)",
                cursor: "pointer"
            }
        },
        highlightOnHoverStyle: {
            backgroundColor: "rgba(255, 255, 255, 0.02)",
            transition: "background-color 0.2s ease",
            borderBottomColor: "rgba(255, 255, 255, 0.05)"
        }
    },
    pagination: {
        style: {
            backgroundColor: "transparent",
            color: "#94a3b8",
            borderTop: "1px solid rgba(255, 255, 255, 0.05)",
            minHeight: "56px"
        },
        pageButtonsStyle: {
            color: "#94a3b8",
            fill: "#94a3b8",
            "&:hover:not(:disabled)": { backgroundColor: "rgba(20, 184, 166, 0.1)", color: "#14b8a6" },
            "&:focus": { outline: "none" },
        },
    },
    noData: { style: { backgroundColor: "transparent" } },
};

// Status badge helper
const getStatusBadge = (status) => {
    switch (status) {
        case "In Transit":
            return "border-amber-500/30 bg-amber-500/10 text-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.15)]";
        case "Confirmed":
            return "border-blue-500/30 bg-blue-500/10 text-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.15)]";
        case "Delivered":
            return "border-emerald-500/30 bg-emerald-500/10 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.15)]";
        case "Cancelled":
            return "border-rose-500/30 bg-rose-500/10 text-rose-400 shadow-[0_0_10px_rgba(239,68,68,0.15)]";
        default:
            return "border-slate-500/30 bg-slate-500/10 text-slate-400";
    }
};

const Bookings = () => {
    // 🔥 1. Empty State for API Data
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(false);

    // 🔥 2. Yahan API Call aayegi
    useEffect(() => {
        // Example:
        // const fetchBookings = async () => {
        //     setLoading(true);
        //     const res = await getBookingsApi();
        //     setBookings(res.data.data);
        //     setLoading(false);
        // };
        // fetchBookings();
    }, []);

    const columns = [
        {
            name: "Booking ID",
            selector: row => row.id,
            sortable: true,
            cell: row => (
                <span className="font-mono text-xs font-bold text-teal-400 bg-teal-500/10 px-2 py-1 rounded border border-teal-500/20">
                    {row.id}
                </span>
            )
        },
        {
            name: "Customer",
            selector: row => row.customer,
            sortable: true,
            cell: row => <span className="font-semibold text-white">{row.customer}</span>
        },
        {
            name: "Route",
            selector: row => `${row.pickup} → ${row.drop}`,
            sortable: true,
            cell: row => (
                <div className="flex items-center gap-2 text-xs text-slate-300">
                    <span className="font-medium">{row.pickup}</span>
                    <ArrowRight size={12} className="text-slate-600" />
                    <span className="font-medium">{row.drop}</span>
                </div>
            )
        },
        {
            name: "Vehicle",
            selector: row => row.vehicle,
            sortable: true,
            cell: row => (
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                    <Truck size={12} className="text-slate-500" />
                    {row.vehicle}
                </span>
            )
        },
        {
            name: "Trip Date",
            selector: row => row.date,
            sortable: true,
            cell: row => <span className="text-xs text-slate-400">{row.date}</span>
        },
        {
            name: "Amount",
            selector: row => row.amount,
            sortable: true,
            cell: row => <span className="font-bold text-white">{row.amount}</span>
        },
        {
            name: "Status",
            selector: row => row.status,
            cell: row => (
                <span className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${getStatusBadge(row.status)}`}>
                    <span className="relative flex h-1.5 w-1.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-75" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-current" />
                    </span>
                    {row.status}
                </span>
            ),
        },
        {
            name: "Action",
            width: "100px",
            cell: () => (
                <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-blue-400 transition-all hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-blue-300" title="View Booking">
                    <Eye size={15} />
                </button>
            ),
        },
    ];

    // Dashboard Counters (Dynamic)
    const totalBookings = bookings.length;
    const inTransit = bookings.filter(b => b.status === "In Transit").length;
    const delivered = bookings.filter(b => b.status === "Delivered").length;
    const cancelled = bookings.filter(b => b.status === "Cancelled").length;

    return (
        <div className="relative min-h-full bg-[#070a13] p-4 sm:p-6 lg:p-8 overflow-hidden">

            {/* Background Ambient Glow */}
            <div className="pointer-events-none absolute top-0 right-0 w-96 h-96 bg-teal-500/5 blur-[120px] rounded-full" />

            <div className="relative z-10">

                {/* Header */}
                <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-2">
                            <FileText size={24} className="text-teal-400" />
                            My Bookings
                        </h1>
                        <p className="mt-1 text-sm text-slate-400">Track and manage your transport bookings.</p>
                    </div>
                </div>

                {/* Stat Cards */}
                <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {/* Total */}
                    <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl transition-all hover:border-slate-500/30">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Total Bookings</p>
                                <h2 className="mt-2 text-3xl font-extrabold text-white">{totalBookings}</h2>
                            </div>
                            <div className="rounded-xl border border-slate-500/20 bg-slate-500/10 p-3 text-slate-300">
                                <Truck size={20} />
                            </div>
                        </div>
                        <div className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full bg-slate-500/10 blur-2xl" />
                    </div>

                    {/* In Transit */}
                    <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl transition-all hover:border-amber-500/30">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">In Transit</p>
                                <h2 className="mt-2 text-3xl font-extrabold text-white">{inTransit}</h2>
                            </div>
                            <div className="rounded-xl border border-amber-500/20 bg-amber-500/10 p-3 text-amber-400">
                                <Clock size={20} />
                            </div>
                        </div>
                        <div className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full bg-amber-500/10 blur-2xl" />
                    </div>

                    {/* Delivered */}
                    <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl transition-all hover:border-emerald-500/30">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Delivered</p>
                                <h2 className="mt-2 text-3xl font-extrabold text-white">{delivered}</h2>
                            </div>
                            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-emerald-400">
                                <CheckCircle size={20} />
                            </div>
                        </div>
                        <div className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full bg-emerald-500/10 blur-2xl" />
                    </div>

                    {/* Cancelled */}
                    <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl transition-all hover:border-rose-500/30">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Cancelled</p>
                                <h2 className="mt-2 text-3xl font-extrabold text-white">{cancelled}</h2>
                            </div>
                            <div className="rounded-xl border border-rose-500/20 bg-rose-500/10 p-3 text-rose-400">
                                <XCircle size={20} />
                            </div>
                        </div>
                        <div className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full bg-rose-500/10 blur-2xl" />
                    </div>
                </div>

                {/* Table Container */}
                <div className="overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 shadow-2xl backdrop-blur-xl">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 px-5 py-4 sm:px-6">
                        <div>
                            <h2 className="text-lg font-bold text-white flex items-center gap-2">
                                All Bookings
                            </h2>
                            <p className="mt-1 text-xs text-slate-400">View your booking details and trip status.</p>
                        </div>

                        {/* Status Filter (Agar API me filter support ho toh isse kaam lena) */}
                        <select className="appearance-none rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none transition-all focus:border-teal-500/50 focus:bg-white/10">
                            <option className="bg-[#0a0f1c]">All Status</option>
                            <option className="bg-[#0a0f1c]">Confirmed</option>
                            <option className="bg-[#0a0f1c]">In Transit</option>
                            <option className="bg-[#0a0f1c]">Delivered</option>
                            <option className="bg-[#0a0f1c]">Cancelled</option>
                        </select>
                    </div>

                    <DataTable
                        columns={columns}
                        data={bookings}
                        customStyles={tableStyles}
                        pagination
                        progressPending={loading}
                        responsive
                        persistTableHead
                        noDataComponent={
                            <div className="py-16 text-center">
                                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800/50 border border-white/5 text-slate-500">
                                    <FileText size={22} />
                                </div>
                                <p className="text-sm font-semibold text-slate-300">No bookings found</p>
                                <p className="text-xs text-slate-500 mt-1">Your bookings will appear here once a customer books a vehicle.</p>
                            </div>
                        }
                    />
                </div>
            </div>
        </div>
    );
};

export default Bookings;