
export default function Topbar() {
  return (
    <header className="glass p-5 flex items-center justify-between">
      <div>
        <h2 className="text-xl font-semibold">
          Overview
        </h2>

        <p className="text-sm text-[var(--muted)] mt-1">
          Monitor your API security and traffic.
        </p>
      </div>

      <div className="text-sm text-[var(--muted)]">
        SecureRate Admin
      </div>
    </header>
  );
}
