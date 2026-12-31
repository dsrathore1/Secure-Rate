import Link from "next/link";
export default function Sidebar() {
  return (
    <aside className="glass w-64 min-h-screen p-5">
      <h2 className="text-xl font-bold">
        SecureRate
      </h2>

      <p className="text-sm text-(--muted) mt-2">
        API Security Platform
      </p>
      <Link
        href="/clients"
        className="flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-300 ease-in-out text-sm"
      >
        {/* <Users size={19} /> */}
        <span>API Clients</span>
      </Link>
      <Link
        href="/policies"
        className="flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-300 ease-in-out text-sm"
      >
        {/* <Users size={19} /> */}
        <span>API Policies</span>
      </Link>
    </aside>
  );
}
