import logo from "./logo.png"
import { ChevronDown, HeartIcon } from "./icons";

export default function Header () {
    return (
       <header className="mx-auto max-w-7xl px-4 py-3">
        <div className="flex items-center gap-4 rounded-2xl bg-white px-5 py-3 shadow-sm ring-1 ring-gray-100">
          <img src={logo} alt="Chowdeck" className="h-7 w-auto shrink-0" />

          <span className="h-9 w-px bg-gray-200" />

          <button className="flex shrink-0 items-center gap-2">
            <svg className="h-4 w-4 text-green-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 21s-7-6-7-11a7 7 0 1114 0c0 5-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>
            <span className="flex flex-col text-left leading-tight">
              <span className="text-[10px] font-semibold uppercase tracking-wide text-gray-400">Location</span>
              <span className="text-sm font-medium text-gray-800">Nigeria</span>
            </span>
            <ChevronDown className="h-4 w-4 text-gray-400" />         
          </button>

          <span className="h-9 w-px bg-gray-200" />

          <div className="relative flex-1">
            <svg className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4-4" /></svg>
            <input type="text" placeholder="Search for an event" className="w-full rounded-full border border-gray-200 py-2.5 pl-11 pr-4 text-sm outline-none focus:border-green-500" />
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <button className="grid h-10 w-10 place-items-center rounded-full border border-gray-200 text-gray-700 hover:bg-gray-50">
              <HeartIcon className="h-5 w-5" />            
            </button>

            <button className="flex h-10 items-center gap-2 rounded-full border border-gray-200 px-3 text-gray-700 hover:bg-gray-50">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="20" r="1" /><circle cx="18" cy="20" r="1" /><path d="M2 3h3l2.4 12.4a1 1 0 001 .6h9.2a1 1 0 001-.8L21 7H6" /></svg>
              <span className="text-sm font-medium">0</span>
            </button>

            {/* Profile — fixed */}
            <button className="flex h-10 items-center gap-2 rounded-full bg-green-700 py-1 pl-1.5 pr-4 text-white hover:bg-green-800">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-white text-green-700">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12a5 5 0 100-10 5 5 0 000 10zm0 2c-5 0-9 2.5-9 6v1h18v-1c0-3.5-4-6-9-6z" /></svg>
              </span>
              <span className="text-sm font-semibold">Profile</span>
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            </button>
          </div>
        </div>
      </header>
    )}