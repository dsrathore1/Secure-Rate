import DashboardLayout from "@/components/layout/DashboardLayout";

export default function Home() {
  return (
    <main className="min-h-screen p-10 flex flex-col items-center justify-center gap-8">

      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight">
          SecureRate
        </h1>

        <p className="mt-3" style={{ color: "var(--muted)" }}>
          Privacy-Preserving API Security Platform
        </p>
      </div>

      <section className="glass glass-hover w-full max-w-2xl p-8">
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          DESIGN SYSTEM PREVIEW
        </p>

        <h2 className="text-2xl font-semibold mt-3">
          Glassmorphism is ready.
        </h2>

        <p className="mt-3" style={{ color: "var(--muted)" }}>
          SecureRate protects APIs through intelligent,
          distributed rate limiting.
        </p>

        <button
          className="mt-6 rounded-lg px-5 py-3 font-medium text-white"
          style={{
            background:
              "linear-gradient(135deg, #9875ff, #6366f1)",
          }}
        >
          Explore Dashboard
        </button>
      </section>

    </main>
  );
}
