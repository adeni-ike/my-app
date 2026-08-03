
const tabs = [
  { label: "Browse all", icon: "🗂️", active: true },
  { label: "My Events", icon: "🎟️" },
  { label: "Free Events", icon: "🎉" },
  { label: "Private", icon: "🔒" },
];


export default function NavTabs () {
    return(
        <nav className="mx-auto max-w-7xl px-6">
        <div className="flex items-center gap-8 border-b border-gray-200">
          {tabs.map((tab) => (
            <button
              key={tab.label}
              className={`flex items-center gap-2 pb-3 text-sm ${
                tab.active
                  ? "border-b-2 border-gray-900 font-semibold text-gray-900"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              <span>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>
      </nav>
    )
}