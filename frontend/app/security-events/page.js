
import DashboardLayout from "@/components/layout/DashboardLayout";
import {
    ShieldAlert,
    AlertTriangle,
    ShieldCheck,
    Activity,
} from "lucide-react";

const eventStats = [
    {
        title: "Total Events",
        value: "1,284",
        icon: Activity,
        color: "#A78BFA",
    },
    {
        title: "Critical Events",
        value: "18",
        icon: ShieldAlert,
        color: "#FB7185",
    },
    {
        title: "Warnings",
        value: "146",
        icon: AlertTriangle,
        color: "#FBBF24",
    },
    {
        title: "Resolved Events",
        value: "1,120",
        icon: ShieldCheck,
        color: "#34D399",
    },
];

const securityEvents = [
    {
        id: "EVT-001",
        type: "Rate Limit Exceeded",
        client: "client_1024",
        statusCode: 429,
        severity: "High",
        time: "10:42 AM",
    },
    {
        id: "EVT-002",
        type: "Invalid API Key",
        client: "client_2081",
        statusCode: 401,
        severity: "Critical",
        time: "10:35 AM",
    },
    {
        id: "EVT-003",
        type: "Suspicious Request Pattern",
        client: "client_1092",
        statusCode: 403,
        severity: "High",
        time: "10:21 AM",
    },
    {
        id: "EVT-004",
        type: "Successful API Request",
        client: "client_3012",
        statusCode: 200,
        severity: "Low",
        time: "10:12 AM",
    },
];

export default function SecurityEventsPage() {
    return (
        <DashboardLayout>
            <div className="space-y-6">
                <div>
                    <p className="text-xs tracking-widest text-[var(--muted)]">
                        SECURERATE / SECURITY EVENTS
                    </p>
                    <h1 className="text-2xl font-bold mt-2">
                        Security Events
                    </h1>
                    <p className="text-sm text-[var(--muted)] mt-2">
                        Monitor suspicious API activity and security incidents.
                    </p>
                </div>

                <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                    {eventStats.map((item) => {
                        const Icon = item.icon;

                        return (
                            <div key={item.title} className="glass glass-hover p-5">
                                <div className="flex justify-between items-center">
                                    <p className="text-sm text-[var(--muted)]">
                                        {item.title}
                                    </p>

                                    <div
                                        className="p-2 rounded-xl"
                                        style={{
                                            color: item.color,
                                            backgroundColor: `${item.color}20`,
                                        }}
                                    >
                                        <Icon size={20} />
                                    </div>
                                </div>

                                <h2 className="text-2xl font-bold mt-5">
                                    {item.value}
                                </h2>

                                <p className="text-xs text-[var(--muted)] mt-2">
                                    Demonstration data
                                </p>
                            </div>
                        );
                    })}
                </section>

                <section className="glass p-6">
                    <div className="mb-6">
                        <h2 className="text-lg font-semibold">
                            Recent Security Events
                        </h2>
                        <p className="text-sm text-[var(--muted)] mt-1">
                            Review recent API activity and detected incidents.
                        </p>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead>
                                <tr className="border-b border-[var(--border)] text-[var(--muted)]">
                                    <th className="py-4 pr-4">Event ID</th>
                                    <th className="py-4 pr-4">Event Type</th>
                                    <th className="py-4 pr-4">Client ID</th>
                                    <th className="py-4 pr-4">HTTP Status</th>
                                    <th className="py-4 pr-4">Severity</th>
                                    <th className="py-4">Time</th>
                                </tr>
                            </thead>

                            <tbody>
                                {securityEvents.map((event) => (
                                    <tr
                                        key={event.id}
                                        className="border-b border-[var(--border)] last:border-0"
                                    >
                                        <td className="py-4 pr-4 font-medium">
                                            {event.id}
                                        </td>
                                        <td className="py-4 pr-4">
                                            {event.type}
                                        </td>
                                        <td className="py-4 pr-4 text-[var(--muted)]">
                                            {event.client}
                                        </td>
                                        <td className="py-4 pr-4">
                                            {event.statusCode}
                                        </td>
                                        <td className="py-4 pr-4">
                                            <span
                                                className={`px-3 py-1 rounded-full text-xs ${event.severity === "Critical"
                                                        ? "bg-rose-500/15 text-rose-400"
                                                        : event.severity === "High"
                                                            ? "bg-amber-500/15 text-amber-400"
                                                            : "bg-emerald-500/15 text-emerald-400"
                                                    }`}
                                            >
                                                {event.severity}
                                            </span>
                                        </td>
                                        <td className="py-4 text-[var(--muted)]">
                                            {event.time}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>
            </div>
        </DashboardLayout>
    );
}
