
import {
  Activity,
  CheckCircle,
  ShieldAlert,
  Zap,
} from "lucide-react";

import StatCard from "./StatCard";

const stats = [
  {
    title: "Total Requests",
    value: "128,450",
    change: "+12.8%",
    description: "vs previous period",
    icon: Activity,
    iconColor: "#A78BFA",
  },
  {
    title: "Allowed Requests",
    value: "121,840",
    change: "94.86%",
    description: "success rate",
    icon: CheckCircle,
    iconColor: "#34D399",
  },
  {
    title: "Blocked Requests",
    value: "6,610",
    change: "5.14%",
    description: "HTTP 429 responses",
    icon: ShieldAlert,
    iconColor: "#FB7185",
  },
  {
    title: "Average Latency",
    value: "4.2 ms",
    change: "Demo",
    description: "illustrative measurement",
    icon: Zap,
    iconColor: "#60A5FA",
  },
];

export default function StatsGrid() {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

      {stats.map((stat) => (
        <StatCard key={stat.title} {...stat} />
      ))}

    </section>
  );
}
