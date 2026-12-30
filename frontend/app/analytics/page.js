"use client";
import DashboardLayout from "@/components/layout/DashboardLayout";
import {
    Activity,
    TrendingUp,
    ShieldAlert,
    Clock,
} from "lucide-react";
import {
    AreaChart,
    Area,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

const analyticsStats = [
    {
        title: "Total API Requests",
        value: "128,450",
        icon: Activity,
        color: "#A78BFA",
    },
    {
        title: "Request Growth",
        value: "+12.8%",
        icon: TrendingUp,
        color: "#34D399",
    },
    {
        title: "Blocked Requests",
        value: "6,610",
        icon: ShieldAlert,
        color: "#FB7185",
    },
    {
        title: "Average Latency",
        value: "4.2 ms",
        icon: Clock,
        color: "#60A5FA",
    },
];

const trafficData = [
    { time: "00:00", requests: 1200, blocked: 80 },
    { time: "04:00", requests: 1800, blocked: 120 },
    { time: "08:00", requests: 3200, blocked: 240 },
    { time: "12:00", requests: 4800, blocked: 350 },
    { time: "16:00", requests: 3900, blocked: 290 },
    { time: "20:00", requests: 2800, blocked: 180 },
];

const responseData = [
    { endpoint: "/auth", requests: 4200 },
    { endpoint: "/users", requests: 3600 },
    { endpoint: "/api/data", requests: 5100 },
    { endpoint: "/payments", requests: 2800 },
    { endpoint: "/reports", requests: 1900 },
];

export default function AnalyticsPage() {
    return (
        <DashboardLayout>
            <div className="space-y-6">
                <div>
                    <p className="text-xs tracking-widest text-[var(--muted)]">
                        SECURERATE / ANALYTICS
                    </p>
                    <h1 className="text-2xl font-bold mt-2">
                        API Analytics
                    </h1>
                    <p className="text-sm text-[var(--muted)] mt-2">
                        Understand API traffic, usage patterns and request performance.
                    </p>
                </div>

                <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                    {analyticsStats.map((item) => {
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
                    <h2 className="text-lg font-semibold">
                        API Traffic Overview
                    </h2>
                    <p className="text-sm text-[var(--muted)] mt-1">
                        Request volume and blocked requests throughout the day.
                    </p>

                    <div className="h-80 mt-6">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={trafficData}>
                                <defs>
                                    <linearGradient id="requestFill" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#A78BFA" stopOpacity={0.4} />
                                        <stop offset="95%" stopColor="#A78BFA" stopOpacity={0} />
                                    </linearGradient>
                                </defs>

                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    stroke="var(--border)"
                                />
                                <XAxis dataKey="time" stroke="var(--muted)" />
                                <YAxis stroke="var(--muted)" />
                                <Tooltip />
                                <Area
                                    type="monotone"
                                    dataKey="requests"
                                    stroke="#A78BFA"
                                    fill="url(#requestFill)"
                                />
                                <Area
                                    type="monotone"
                                    dataKey="blocked"
                                    stroke="#FB7185"
                                    fill="none"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </section>

                <section className="glass p-6">
                    <h2 className="text-lg font-semibold">
                        Requests by Endpoint
                    </h2>
                    <p className="text-sm text-[var(--muted)] mt-1">
                        Compare request volume across API endpoints.
                    </p>

                    <div className="h-80 mt-6">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={responseData}>
                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    stroke="var(--border)"
                                />
                                <XAxis dataKey="endpoint" stroke="var(--muted)" />
                                <YAxis stroke="var(--muted)" />
                                <Tooltip />
                                <Bar
                                    dataKey="requests"
                                    fill="#818CF8"
                                    radius={[6, 6, 0, 0]}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </section>
            </div>
        </DashboardLayout>
    );
}
