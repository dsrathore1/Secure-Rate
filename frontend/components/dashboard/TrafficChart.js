"use client";

import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
} from "recharts";

const trafficData = [
    { time: "08:00", allowed: 1200, blocked: 80 },
    { time: "09:00", allowed: 1800, blocked: 120 },
    { time: "10:00", allowed: 2400, blocked: 150 },
    { time: "11:00", allowed: 2100, blocked: 180 },
    { time: "12:00", allowed: 3100, blocked: 220 },
    { time: "13:00", allowed: 2800, blocked: 190 },
    { time: "14:00", allowed: 3500, blocked: 260 },
    { time: "15:00", allowed: 3200, blocked: 210 },
];

export default function TrafficChart() {
    return (
        <div className="glass p-4 sm:p-6 w-full min-w-0 overflow-hidden">
            <div className="mb-6">
                <h2 className="text-lg font-semibold">API Traffic Overview</h2>

                <p className="text-sm text-[var(--muted)] mt-1">
                    Hourly allowed and blocked requests · Demo data
                </p>
            </div>

            <div className="w-full h-[280px] sm:h-[320px]">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={trafficData}>
                        <defs>
                            <linearGradient id="allowedGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.4} />
                                <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                            </linearGradient>

                            <linearGradient id="blockedGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#F43F5E" stopOpacity={0.35} />
                                <stop offset="95%" stopColor="#F43F5E" stopOpacity={0} />
                            </linearGradient>
                        </defs>

                        <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />

                        <XAxis dataKey="time" stroke="var(--muted)" fontSize={12} />

                        <YAxis stroke="var(--muted)" fontSize={12} />

                        <Tooltip
                            contentStyle={{
                                background: "#17172B",
                                border: "1px solid #393957",
                                borderRadius: "12px",
                                color: "#FFFFFF",
                            }}
                        />

                        <Legend />

                        <Area
                            type="monotone"
                            dataKey="allowed"
                            name="Allowed Requests"
                            stroke="#8B5CF6"
                            fill="url(#allowedGradient)"
                            strokeWidth={2}
                        />

                        <Area
                            type="monotone"
                            dataKey="blocked"
                            name="Blocked Requests"
                            stroke="#F43F5E"
                            fill="url(#blockedGradient)"
                            strokeWidth={2}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
