import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function DashboardLayout({ children }) {
  return (
    <main className="min-h-screen p-4 md:p-6">
      <div className="flex gap-5 max-w-[1600px] mx-auto">

        <div className="hidden lg:block shrink-0">
          <Sidebar />
        </div>

        <section className="flex-1 min-w-0 flex flex-col gap-5">
          <Topbar />

          <div className="flex-1">
            {children}
          </div>
        </section>

      </div>
    </main>
  );
}