import {
    ShieldAlert,
    KeyRound,
    Activity,
    ShieldCheck,
    Clock,
} from "lucide-react";

const events = [
    {
        id: 1,
        title: "Rate limit exceeded",
        client: "client_8f21",
        status: "429",
        severity: "High",
        time: "2 minutes ago",
        icon: ShieldAlert,
        color: "#FB7185",
    },
    {
        id: 2,
        title: "Invalid API key",
        client: "client_2a91",
        status: "401",
        severity: "High",
        time: "8 minutes ago",
        icon: KeyRound,
        color: "#FB923C",
    },
    {
        id: 3,
        title: "Suspicious request pattern",
        client: "client_7c31",
        status: "403",
        severity: "Medium",
        time: "15 minutes ago",
        icon: Activity,
        color: "#FBBF24",
    },
    {
        id: 4,
        title: "Successful API request",
        client: "client_4b12",
        status: "200",
        severity: "Low",
        time: "22 minutes ago",
        icon: ShieldCheck,
        color: "#34D399",
    },
];

export default function SecurityActivity() {
    return (
        <section className="glass p-6">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-lg font-semibold">Recent Security Activity</h2>

                    <p className="text-sm text-[var(--muted)] mt-1">
                        Latest API security events · Demo data
                    </p>
                </div>

                <span className="text-xs rounded-full px-3 py-1 bg-violet-500/15 text-violet-400">
                    Recent events
                </span>
            </div>

            <div className="space-y-4">
                {events.map((event) => {
                    const Icon = event.icon;

                    return (
                        <div
                            key={event.id}
                            className="flex items-center gap-4 border-b border-[var(--border)] pb-4 last:border-0 last:pb-0"
                        >
                            <div
                                className="rounded-xl p-3 shrink-0"
                                style={{
                                    color: event.color,
                                    backgroundColor: `${event.color}18`,
                                }}
                            >
                                <Icon size={20} />
                            </div>

                            <div className="flex-1 min-w-0">
                                <h3 className="text-sm font-medium">{event.title}</h3>

                                <p className="text-xs text-[var(--muted)] mt-1">
                                    {event.client}
                                </p>
                            </div>

                            <div className="text-right shrink-0">
                                <span
                                    className="text-xs rounded-md px-2 py-1"
                                    style={{
                                        color: event.color,
                                        backgroundColor: `${event.color}18`,
                                    }}
                                >
                                    HTTP {event.status}
                                </span>

                                <p className="text-xs text-[var(--muted)] mt-2">
                                    <Clock size={12} className="inline mr-1" />
                                    {event.time}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
