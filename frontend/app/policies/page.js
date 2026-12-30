
import DashboardLayout from "@/components/layout/DashboardLayout";
import {
    ShieldCheck,
    ShieldAlert,
    Clock,
    Layers,
} from "lucide-react";

const policyStats = [
    {
        title: "Total Policies",
        value: "24",
        icon: Layers,
        color: "#A78BFA",
    },
    {
        title: "Active Policies",
        value: "18",
        icon: ShieldCheck,
        color: "#34D399",
    },
    {
        title: "Inactive Policies",
        value: "6",
        icon: ShieldAlert,
        color: "#FB7185",
    },
    {
        title: "Default Window",
        value: "60 sec",
        icon: Clock,
        color: "#60A5FA",
    },
];

const policies = [
    {
        name: "Standard API Policy",
        limit: "100 requests",
        window: "60 seconds",
        status: "Active",
    },
    {
        name: "Authentication Policy",
        limit: "10 requests",
        window: "60 seconds",
        status: "Active",
    },
    {
        name: "Premium Client Policy",
        limit: "500 requests",
        window: "60 seconds",
        status: "Active",
    },
    {
        name: "Legacy Client Policy",
        limit: "50 requests",
        window: "60 seconds",
        status: "Inactive",
    },
];

export default function PoliciesPage() {
    return (
        <DashboardLayout>
            <div className="space-y-6">
                <div>
                    <p className="text-xs tracking-widest text-[var(--muted)]">
                        SECURERATE / POLICIES
                    </p>
                    <h1 className="text-2xl font-bold mt-2">
                        Rate Limit Policies
                    </h1>
                    <p className="text-sm text-[var(--muted)] mt-2">
                        Configure request limits and control API access behaviour.
                    </p>
                </div>

                <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                    {policyStats.map((item) => {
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
                            Configured Policies
                        </h2>
                        <p className="text-sm text-[var(--muted)] mt-1">
                            Overview of available rate-limiting configurations.
                        </p>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead>
                                <tr className="border-b border-[var(--border)] text-[var(--muted)]">
                                    <th className="py-4 pr-4">Policy Name</th>
                                    <th className="py-4 pr-4">Request Limit</th>
                                    <th className="py-4 pr-4">Time Window</th>
                                    <th className="py-4">Status</th>
                                </tr>
                            </thead>

                            <tbody>
                                {policies.map((policy) => (
                                    <tr
                                        key={policy.name}
                                        className="border-b border-[var(--border)] last:border-0"
                                    >
                                        <td className="py-4 pr-4 font-medium">
                                            {policy.name}
                                        </td>
                                        <td className="py-4 pr-4 text-[var(--muted)]">
                                            {policy.limit}
                                        </td>
                                        <td className="py-4 pr-4 text-[var(--muted)]">
                                            {policy.window}
                                        </td>
                                        <td className="py-4">
                                            <span
                                                className={`px-3 py-1 rounded-full text-xs ${policy.status === "Active"
                                                    ? "bg-emerald-500/15 text-emerald-400"
                                                    : "bg-rose-500/15 text-rose-400"
                                                    }`}
                                            >
                                                {policy.status}
                                            </span>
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
