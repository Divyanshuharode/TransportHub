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
        case "Pending":
            return "border-amber-500/30 bg-amber-500/10 text-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.15)]";
        case "Accepted":
            return "border-emerald-500/30 bg-emerald-500/10 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.15)]";
        case "Rejected":
            return "border-rose-500/30 bg-rose-500/10 text-rose-400 shadow-[0_0_10px_rgba(239,68,68,0.15)]";
        default:
            return "border-slate-500/30 bg-slate-500/10 text-slate-400";
    }
};

const Transport_Requests = () => {
    // 🔥 1. Empty State for API Data
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(false);

    // 🔥 2. Yahan API Call aayegi (Example)
    useEffect(() => {
        // const fetchRequests = async () => {
        //     setLoading(true);
        //     const res = await getTransportRequestsApi();
        //     setRequests(res.data.data);
        //     setLoading(false);
        // };
        // fetchRequests();
    }, []);

    // 🔥 3. Action Handlers (API connect karna yahan)
    const handleAccept = (id) => {
        console.log("Accepted request ID:", id);
        // API call: acceptRequestApi(id).then(() => fetchRequests());
    };

    const handleReject = (id) => {
        console.log("Rejected request ID:", id);
        // API call: rejectRequestApi(id).then(() => fetchRequests());
    };

    const columns = [
        {
            name: "Request ID",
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
            name: "Actions",
            width: "160px",
            cell: row => (
                <div className="flex items-center gap-2">
                    <button
                        title="View Details"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-blue-400 transition-all hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-blue-300"
                    >
                        <Eye size={15} />
                    </button>

                    {row.status === "Pending" && (
                        <>
                            <button
                                onClick={() => handleAccept(row.id)}
                                title="Accept Request"
                                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-emerald-400 transition-all hover:border-emerald-500/50 hover:bg-emerald-500/10 hover:text-emerald-300"
                            >
                                <CheckCircle size={15} />
                            </button>
                            <button
                                onClick={() => handleReject(row.id)}
                                title="Reject Request"
                                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-rose-400 transition-all hover:border-rose-500/50 hover:bg-rose-500/10 hover:text-rose-300"
                            >
                                <XCircle size={15} />
                            </button>
                        </>
                    )}
                </div>
            ),
        },
    ];

    // Dynamic Counters
    const totalRequests = requests.length;
    const pendingRequests = requests.filter(r => r.status === "Pending").length;
    const acceptedRequests = requests.filter(r => r.status === "Accepted").length;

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
                            Transport Requests
                        </h1>
                        <p className="mt-1 text-sm text-slate-400">Manage and respond to your transport booking requests.</p>
                    </div>
                </div>

                {/* Stat Cards */}
                <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {/* Total */}
                    <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl transition-all hover:border-slate-500/30">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Total Requests</p>
                                <h2 className="mt-2 text-3xl font-extrabold text-white">{totalRequests}</h2>
                            </div>
                            <div className="rounded-xl border border-slate-500/20 bg-slate-500/10 p-3 text-slate-300">
                                <Truck size={20} />
                            </div>
                        </div>
                        <div className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full bg-slate-500/10 blur-2xl" />
                    </div>

                    {/* Pending */}
                    <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl transition-all hover:border-amber-500/30">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Pending Requests</p>
                                <h2 className="mt-2 text-3xl font-extrabold text-white">{pendingRequests}</h2>
                            </div>
                            <div className="rounded-xl border border-amber-500/20 bg-amber-500/10 p-3 text-amber-400">
                                <Clock size={20} />
                            </div>
                        </div>
                        <div className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full bg-amber-500/10 blur-2xl" />
                    </div>

                    {/* Accepted */}
                    <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 p-5 shadow-2xl backdrop-blur-xl transition-all hover:border-emerald-500/30">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Accepted Requests</p>
                                <h2 className="mt-2 text-3xl font-extrabold text-white">{acceptedRequests}</h2>
                            </div>
                            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-emerald-400">
                                <CheckCircle size={20} />
                            </div>
                        </div>
                        <div className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full bg-emerald-500/10 blur-2xl" />
                    </div>
                </div>

                {/* Table Container */}
                <div className="overflow-hidden rounded-2xl border border-white/5 bg-[#0a0f1c]/80 shadow-2xl backdrop-blur-xl">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 px-5 py-4 sm:px-6">
                        <div>
                            <h2 className="text-lg font-bold text-white flex items-center gap-2">
                                All Requests
                            </h2>
                            <p className="mt-1 text-xs text-slate-400">Review customer booking details.</p>
                        </div>

                        <select className="appearance-none rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none transition-all focus:border-teal-500/50 focus:bg-white/10">
                            <option className="bg-[#0a0f1c]">All Status</option>
                            <option className="bg-[#0a0f1c]">Pending</option>
                            <option className="bg-[#0a0f1c]">Accepted</option>
                            <option className="bg-[#0a0f1c]">Rejected</option>
                        </select>
                    </div>

                    <DataTable
                        columns={columns}
                        data={requests}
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
                                <p className="text-sm font-semibold text-slate-300">No requests found</p>
                                <p className="text-xs text-slate-500 mt-1">New transport requests will appear here.</p>
                            </div>
                        }
                    />
                </div>
            </div>
        </div>
    );
};

export default Transport_Requests;