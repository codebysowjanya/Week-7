import { LayoutDashboard, Users, Settings } from "lucide-react";

const navItems = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    page: "Dashboard",
  },
  {
    label: "Users",
    icon: Users,
    page: "Users",
  },
  {
    label: "Settings",
    icon: Settings,
    page: "Settings",
  },
];

function Sidebar({ currentPage, setCurrentPage }) {
  return (
    <aside className="w-full max-w-72 bg-slate-950 text-slate-100 min-h-screen px-4 py-6 md:w-72 lg:px-6">
      <div className="flex min-h-full flex-col justify-between">
        <div>
          <div className="mb-10 rounded-3xl border border-slate-800 bg-slate-900/95 p-5 shadow-[0_20px_60px_-40px_rgba(15,23,42,0.8)]">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
              SaaS Admin
            </p>
            <h1 className="mt-3 text-2xl font-semibold text-white">
              Control Panel
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              Navigate the app and manage your workspace.
            </p>
          </div>

          <nav className="space-y-2">
            {navItems.map(({ label, icon: Icon, page }) => {
              const isActive = currentPage === page;

              return (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage?.(page)}
                  className={`group flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left transition duration-200 ease-in-out ${
                    isActive
                      ? "border-violet-500 bg-violet-500/15 text-violet-100 shadow-lg shadow-violet-500/10"
                      : "border-transparent text-slate-300 hover:border-slate-700 hover:bg-slate-900/80 hover:text-white"
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 min-w-[40px] items-center justify-center rounded-2xl transition duration-200 ${
                      isActive
                        ? "bg-violet-500/20 text-violet-300"
                        : "bg-slate-800/90 text-slate-400 group-hover:bg-slate-700 group-hover:text-white"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-medium">{label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-900/90 p-5 text-sm text-slate-400">
          <p className="font-semibold text-slate-100">Quick tip</p>
          <p className="mt-2 leading-6">
            Tap a menu item to switch pages. The active item is highlighted for
            easy navigation.
          </p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;