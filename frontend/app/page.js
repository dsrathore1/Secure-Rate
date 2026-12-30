
import DashboardLayout from "@/components/layout/DashboardLayout";
import StatsGrid from "@/components/dashboard/StatsGrid";
import TrafficChart from "@/components/dashboard/TrafficChart";
import SecurityActivity from "@/components/dashboard/SecurityActivity";

export default function Home() {
  return (
    <DashboardLayout>
      <div className="space-y-6">

        {/* Dashboard heading */}
        <div>
          <p className="text-xs tracking-widest text-[var(--muted)]">
            SECURERATE / OVERVIEW
          </p>

          <h1 className="text-2xl font-bold mt-2">
            Dashboard Overview
          </h1>

          <p className="text-sm text-[var(--muted)] mt-2">
            Monitor API traffic and security performance.
          </p>
        </div>

        {/* Statistics */}
        <StatsGrid />

        {/* Analytics */}
        <TrafficChart />

        {/* Security activity */}
        <SecurityActivity />

      </div>
    </DashboardLayout>
  );
}
