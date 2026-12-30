import DashboardLayout from "@/components/layout/DashboardLayout";
import { Users, UserCheck, UserX, KeyRound } from "lucide-react";

const overview = [
    {
        title: "Total Clients",
        value: "248",
        icon: Users,
        color: "#A78BFA",
    },
    {
        title: "Active Clients",
        value: "215",
        icon: UserCheck,
        color: "#34D399",
    },
    {
        title: "Inactive Clients",
        value: "33",
        icon: UserX,
        color: "#FB7185",
    },
    {
        title: "Active API Keys",
        value: "196",
        icon: KeyRound,
        color: "#60A5FA",
    },
];

export default function ClientsPage() {
    return (
        <DashboardLayout>
            <div className="space-y-6">
                {/* Page heading */}
                <div>
                    <p className="text-xs tracking-widest text-[var(--muted)]">
                        SECURERATE / CLIENTS
                    </p>

                    <h1 className="text-2xl font-bold mt-2">API Clients</h1>

                    <p className="text-sm text-[var(--muted)] mt-2">
                        Manage API consumers, credentials and access status.
                    </p>
                </div>

                {/* Overview cards */}
                <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                    {overview.map((item) => {
                        const Icon = item.icon;

                        return (
                            <div key={item.title} className="glass glass-hover p-5">
                                <div className="flex justify-between items-center">
                                    <p className="text-sm text-[var(--muted)]">{item.title}</p>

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

                                <h2 className="text-2xl font-bold mt-5">{item.value}</h2>

                                <p className="text-xs text-[var(--muted)] mt-2">
                                    Demonstration data
                                </p>
                            </div>
                        );
                    })}
                </section>

                {/* Client table placeholder */}
                <section className="glass p-6">
                    <div>
                        <h2 className="text-lg font-semibold">Registered Clients</h2>

                        <p className="text-sm text-[var(--muted)] mt-1">
                            Manage applications registered with SecureRate.
                        </p>
                    </div>

                    <div className="mt-8 text-center py-12">
                        <Users size={38} className="mx-auto text-violet-400" />

                        <h3 className="font-medium mt-4">Client management</h3>

                        <p className="text-sm text-[var(--muted)] mt-2">
                            Client records and management controls will be added next.
                        </p>
                    </div>
                </section>
            </div>
        </DashboardLayout>
    );
}
