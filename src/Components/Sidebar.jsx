import Icon from "./Icon";

const navigationItems = [
  { page: "Dashboard", icon: "dashboard" },
  { page: "Transactions", icon: "list" },
  { page: "Reports", icon: "chart" },
  { page: "Settings", icon: "settings" },
];

export default function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="flex items-center justify-between gap-3 rounded-[17px] bg-linear-to-br from-[#142346] to-[#101d3c] p-2.5 text-white sm:p-3 lg:sticky lg:top-4.5 lg:h-[calc(100vh-36px)] lg:min-h-150 lg:flex-col lg:justify-start lg:overflow-hidden lg:p-6">
      <div className="flex shrink-0 items-center gap-2.5 max-[620px]:hidden lg:flex lg:flex-col lg:gap-2.5">
        <span className="grid size-10.5 place-items-center rounded-xl bg-linear-to-br from-[#6ea5ff] to-[#3156ed] shadow-lg lg:size-16.5 lg:rounded-[17px]">
          <Icon name="wallet" size={32} className="max-lg:size-5.75" />
        </span>
        <span className="text-sm font-extrabold leading-tight lg:text-center lg:text-[19px]">
          Expense <strong className="text-[#79a8ff] lg:block">Tracker</strong>
        </span>
      </div>

      <nav
        className="flex min-w-0 flex-1 justify-between gap-1 lg:mt-10 lg:grid lg:flex-none lg:grid-cols-1 lg:gap-2"
        aria-label="Main navigation"
      >
        {navigationItems.map(({ page, icon }) => {
          const isActive = activePage === page;

          return (
            <button
              key={page}
              onClick={() => setActivePage(page)}
              aria-current={isActive ? "page" : undefined}
              className={`flex min-h-11 min-w-0 flex-1 flex-col items-center justify-center gap-0.75 rounded-xl px-1 text-[10px] font-medium transition-colors lg:flex-row lg:flex-none lg:justify-start lg:gap-3.25 lg:px-3.25 lg:text-sm ${
                isActive
                  ? "bg-[#3863f2] text-white hover:bg-[#3156e9]"
                  : "text-[#e3eaff] hover:bg-[#3156e9]"
              }`}
              type="button"
            >
              <Icon name={icon} size={18} className="lg:size-5" />
              <span>{page}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto hidden min-h-33 w-full place-content-center justify-items-center gap-3 rounded-[14px] bg-linear-to-br from-[#20345f] to-[#17274d] text-center text-[#8eb3ff] lg:grid">
        <Icon name="chart" size={28} />
        <p className="text-[13px] font-semibold leading-5 text-[#f0f4ff]">
          Plan Better.
          <br />
          Spend Smarter!
        </p>
      </div>
    </aside>
  );
}
