import DataTable from "react-data-table-component";
import { ClipboardList, Clock, Truck, CheckCircle2, Plus, Route as RouteIcon } from "lucide-react";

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
            minHeight: "58px",
            borderBottom: "1px solid rgba(255, 255, 255, 0.05)"
        },
        highlightOnHoverStyle: { backgroundColor: "rgba(255, 255, 255, 0.02)" }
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

const bookings = [
    { id: "BK-501", customer: "Aarav Sharma", transporter: "Mehta Logistics", pickup: "Delhi", drop: "Jaipur", vehicle: "Tata Ace", date: "Oct 20, 2026", status: "Confirmed" },
    { id: "BK-502", customer: "Meera Patel", transporter: "SK Transport", pickup: "Jaipur", drop: "Agra", vehicle: "Eicher Pro 2049", date: "Oct 20, 2026", status: "Pending" },
    { id: "BK-503", customer: "Kabir Verma", transporter: "Rao Roadways", pickup: "Mumbai", drop: "Pune", vehicle: "Ashok Leyland Dost", date: "Oct 19, 2026", status: "In Transit" },
    { id: "BK-504", customer: "Anaya Singh", transporter: "NorthStar Cargo", pickup: "Chandigarh", drop: "Delhi", vehicle: "Mahindra Bolero", date: "Oct 18, 2026", status: "Completed" },
    { id: "BK-505", customer: "Ishaan Gupta", transporter: "Mehta Logistics", pickup: "Delhi", drop: "Lucknow", vehicle: "BharatBenz 1217", date: "Oct 17, 2026", status: "Cancelled" },
];

// Helper for glowing status badges
const getStatusBadge = (status) => {
    switch (status) {
        case "Confirmed": return "border-blue-500/30 bg-blue-500/10 text-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.15)]";
        case "Pending": return "border-amber-500/30 bg-amber-500/10 text-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.15)]";
        case "In Transit": return "border-indigo-500/30 bg-indigo-500/10 text-indigo-400 shadow-[0_0_10px_rgba(99,102,241,0.15)]";
        case "Completed": return "border-emerald-500/30 bg-emerald-500/10 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.15)]";
        case "Cancelled": return "border-rose-500/30 bg-rose-500/10 text-rose-400 shadow-[0_0_10px_rgba(239,68,68,0.15)]";
        default: return "border-slate-500/30 bg-slate-500/10 text-slate-400";
    }
};

function Bookings() {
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
            name: "Transporter",
            selector: row => row.transporter,
            sortable: true,
            cell: row => <span className="text-xs text-slate-400">{row.transporter}</span>
        },
        {
            name: "Route",
            selector: row => `${row.pickup} → ${row.drop}`,
            sortable: true,
            cell: row => (
                <div className="flex items-center gap-2 text-xs text-slate-300">
                    <span className="font-medium">{row.pickup}</span>
                    <span className="text-slate-600">→</span>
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
            name: "Date",
            selector: row => row.date,
            sortable: true,
            cell: row => <span className="text-xs text-slate-500">{row.date}</span>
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
            cell: () => (
                <div className="flex gap-2">
                    <button className="flex h-8 px-3 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-blue-400 text-xs font-semibold transition-all hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-blue-300">
                        View
                    </button>
                    <button className="flex h-8 px-3 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-rose-400 text-xs font-semibold transition-all hover:border-rose-500/50 hover:bg-rose-500/10 hover:text-rose-300">
                        Cancel
                    </button>
                </div>
            ),
        },
    ];

    return (
        <div className="relative min-h-full bg-[#070a13] p-4 sm:p-6 lg:p-8 overflow-hidden">

            {/* Background Ambient Glow */}
            <div className="pointer-events-none absolute top-0 right-0 w-96 h-96 bg-blue-500/5 blur-[120px] rounded-full" />

            <div className="relative z-10">

                {/* Header */}
                <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-teal-400 flex items-center gap-1.5">
                            <RouteIcon size={12} /> Operations
                        </p>
                        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-white">Bookings</h1>
                        <p className="mt-1 text-sm text-slate-400">Manage and track customer shipments.</p>
                    </div>
                    <button className="group flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-2.5 text-sm font-bold text-[#070a13] shadow-[0_0_20px_rgba(20,184,166,0.3)] transition-all hover:bg-teal-400 hover:shadow-[0_0_30px_rgba(20,184,166,0.5)]">
                        <Plus size={18} strokeWidth={3} className="transition-transform group-hover:rotate-90" />
                        Add Booking
                    </button>
                </div>

                {/* Stat Cards */}
                <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {/* Total */}
                    <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl transition-all hover:border-slate-500/30">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Total Bookings</p>
                                <h2 className="mt-2 text-3xl font-extrabold text-white">5</h2>
                            </div>
                            <div className="rounded-xl border border-slate-500/20 bg-slate-500/10 p-3 text-slate-300">
                                <ClipboardList size={20} />
                            </div>
                        </div>
                        <div className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full bg-slate-500/10 blur-2xl" />
                    </div>

                    {/* Pending */}
                    <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl transition-all hover:border-amber-500/30">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Pending</p>
                                <h2 className="mt-2 text-3xl font-extrabold text-white">1</h2>
                            </div>
                            <div className="rounded-xl border border-amber-500/20 bg-amber-500/10 p-3 text-amber-400">
                                <Clock size={20} />
                            </div>
                        </div>
                        <div className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full bg-amber-500/10 blur-2xl" />
                    </div>

                    {/* In Transit */}
                    <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl transition-all hover:border-indigo-500/30">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">In Transit</p>
                                <h2 className="mt-2 text-3xl font-extrabold text-white">1</h2>
                            </div>
                            <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/10 p-3 text-indigo-400">
                                <Truck size={20} />
                            </div>
                        </div>
                        <div className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full bg-indigo-500/10 blur-2xl" />
                    </div>

                    {/* Completed */}
                    <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl transition-all hover:border-emerald-500/30">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Completed</p>
                                <h2 className="mt-2 text-3xl font-extrabold text-white">1</h2>
                            </div>
                            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-emerald-400">
                                <CheckCircle2 size={20} />
                            </div>
                        </div>
                        <div className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full bg-emerald-500/10 blur-2xl" />
                    </div>
                </div>

                {/* Middle Info Cards */}
                <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-2">

                    {/* Booking Status List */}
                    <div className="overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl">
                        <h2 className="mb-4 flex items-center gap-2 text-sm font-bold text-white">
                            <ClipboardList size={16} className="text-teal-400" /> Booking Status
                        </h2>
                        <div className="space-y-3 text-sm">
                            {[
                                { label: "Confirmed", val: "1", color: "text-blue-400" },
                                { label: "Pending", val: "1", color: "text-amber-400" },
                                { label: "In transit", val: "1", color: "text-indigo-400" },
                                { label: "Cancelled", val: "1", color: "text-rose-400" },
                            ].map((s, i) => (
                                <div key={i} className="flex justify-between items-center border-b border-white/5 pb-2 last:border-0 last:pb-0">
                                    <span className="text-slate-400">{s.label}</span>
                                    <span className={`font-bold ${s.color}`}>{s.val}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Recent Bookings */}
                    <div className="overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl">
                        <h2 className="mb-4 flex items-center gap-2 text-sm font-bold text-white">
                            <Clock size={16} className="text-blue-400" /> Recent Bookings
                        </h2>
                        <div className="space-y-3 text-sm">
                            {[
                                { id: "BK-501", route: "Delhi to Jaipur", status: "Confirmed", color: "text-blue-400" },
                                { id: "BK-502", route: "Jaipur to Agra", status: "Pending", color: "text-amber-400" },
                                { id: "BK-503", route: "Mumbai to Pune", status: "In transit", color: "text-indigo-400" },
                            ].map((b, i) => (
                                <div key={i} className="flex justify-between gap-3 items-center border-b border-white/5 pb-2 last:border-0 last:pb-0">
                                    <span className="text-slate-400 truncate">
                                        <span className="font-mono text-[11px] text-teal-400">{b.id}</span> · {b.route}
                                    </span>
                                    <span className={`font-semibold text-[11px] uppercase tracking-wider ${b.color}`}>{b.status}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bookings Table */}
                <div className="overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 shadow-2xl backdrop-blur-xl">
                    <div className="border-b border-white/5 px-5 py-4 sm:px-6">
                        <h2 className="text-lg font-bold text-white">Booking List</h2>
                        <p className="mt-1 text-xs text-slate-400">5 bookings in the system</p>
                    </div>
                    <DataTable
                        columns={columns}
                        data={bookings}
                        customStyles={tableStyles}
                        pagination
                        highlightOnHover
                        responsive
                        persistTableHead
                        noDataComponent={
                            <div className="py-16 text-center">
                                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800/50 border border-white/5 text-slate-500">
                                    <ClipboardList size={22} />
                                </div>
                                <p className="text-sm font-semibold text-slate-300">No bookings found</p>
                                <p className="text-xs text-slate-500 mt-1">No bookings are currently in the system.</p>
                            </div>
                        }
                    />
                </div>
            </div>
        </div>
    );
}

export default Bookings;