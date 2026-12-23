
import {
    CalendarDays,
    Clock,
    MapPin,
    Car
} from "lucide-react";

const cards = [
    { title: "Total Bookings", key: "totalBookings", icon: CalendarDays, color: "text-cyan-400", bg: "bg-cyan-400/10" },
    { title: "Pending Requests", key: "pendingRequests", icon: Clock, color: "text-amber-400", bg: "bg-amber-400/10" },
    { title: "Active Trips", key: "activeTrips", icon: MapPin, color: "text-violet-400", bg: "bg-violet-400/10" },
    { title: "Available Vehicles", key: "availableVehicles", icon: Car, color: "text-emerald-400", bg: "bg-emerald-400/10" }
];

export default function DashboardCards({ stats = {} }) {
    return (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {cards.map((item) => {
                const Icon = item.icon;

                return (
                    <div
                        key={item.key}
                        className="group relative overflow-hidden rounded-xl border border-white/[0.07] bg-[#0d1425] p-4 transition-all hover:border-teal-400/30"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                                    {item.title}
                                </p>
                                <h2 className="mt-1.5 text-2xl font-bold text-white">
                                    {Number(stats[item.key] || 0).toLocaleString("en-IN")}
                                </h2>
                            </div>

                            <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${item.bg} ${item.color}`}>
                                <Icon size={18} />
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
