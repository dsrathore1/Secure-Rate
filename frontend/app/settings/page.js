
"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import {
    Settings,
    ShieldCheck,
    Gauge,
    Activity,
    Bell,
} from "lucide-react";

const settingsGroups = [
    {
        title: "General Settings",
        description: "Basic platform configuration and preferences.",
        icon: Settings,
        items: [
            {
                name: "Platform Name",
                value: "SecureRate",
                description: "Name displayed across the platform.",
            },
            {
                name: "Environment",
                value: "Development",
                description: "Current application environment.",
            },
        ],
    },
    {
        title: "Security Settings",
        description: "Configure authentication and security behaviour.",
        icon: ShieldCheck,
        items: [
            {
                name: "API Key Authentication",
                value: "Enabled",
                description: "Require API keys for protected endpoints.",
            },
            {
                name: "Request Logging",
                value: "Enabled",
                description: "Record security-related request events.",
            },
        ],
    },
    {
        title: "Rate Limiting",
        description: "Default request limiting configuration.",
        icon: Gauge,
        items: [
            {
                name: "Default Request Limit",
                value: "100 requests",
                description: "Maximum requests allowed per time window.",
            },
            {
                name: "Default Time Window",
                value: "60 seconds",
                description: "Duration of the default rate-limit window.",
            },
        ],
    },
    {
        title: "Monitoring & Notifications",
        description: "Platform monitoring preferences.",
        icon: Bell,
        items: [
            {
                name: "Security Alerts",
                value: "Enabled",
                description: "Display security events in the dashboard.",
            },
            {
                name: "System Monitoring",
                value: "Enabled",
                description: "Monitor application health and performance.",
            },
        ],
    },
];

export default function SettingsPage() {
    return (
        <DashboardLayout>
            <div className="space-y-6">
                <div>
                    <p className="text-xs tracking-widest text-[var(--muted)]">
                        SECURERATE / SETTINGS
                    </p>
                    <h1 className="text-2xl font-bold mt-2">
                        Platform Settings
                    </h1>
                    <p className="text-sm text-[var(--muted)] mt-2">
                        Review platform configuration and security preferences.
                    </p>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                    {settingsGroups.map((group) => {
                        const Icon = group.icon;

                        return (
                            <section key={group.title} className="glass p-6">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-3 rounded-xl bg-violet-500/15 text-violet-400">
                                        <Icon size={22} />
                                    </div>

                                    <div>
                                        <h2 className="font-semibold">
                                            {group.title}
                                        </h2>
                                        <p className="text-xs text-[var(--muted)] mt-1">
                                            {group.description}
                                        </p>
                                    </div>
                                </div>

                                <div className="space-y-5">
                                    {group.items.map((item) => (
                                        <div
                                            key={item.name}
                                            className="flex justify-between items-start gap-4 border-t border-[var(--border)] pt-4"
                                        >
                                            <div>
                                                <p className="text-sm font-medium">
                                                    {item.name}
                                                </p>
                                                <p className="text-xs text-[var(--muted)] mt-1">
                                                    {item.description}
                                                </p>
                                            </div>

                                            <span className="text-xs font-medium text-violet-400 whitespace-nowrap">
                                                {item.value}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        );
                    })}
                </div>

                <section className="glass p-5 flex items-center gap-3">
                    <Activity size={20} className="text-emerald-400" />
                    <div>
                        <p className="text-sm font-medium">
                            Configuration Preview
                        </p>
                        <p className="text-xs text-[var(--muted)] mt-1">
                            These settings are demonstration values and are not yet connected to the backend.
                        </p>
                    </div>
                </section>
            </div>
        </DashboardLayout>
    );
}

