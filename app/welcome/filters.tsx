import { ChevronDown } from "./icons";

const filters = ["Category", "Price", "Date", "Rating", "City", "Type"];


export default function FilterBar () {
    return(
        <div className="mx-auto max-w-7xl px-6 py-4">
                <div className="flex flex-wrap items-center gap-2">
                  <button className="flex items-center gap-2 rounded-full border border-gray-300 px-4 py-2 text-sm font-medium text-gray-800">
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 5h18M6 12h12M10 19h4" /></svg>
                    All Filters
                  </button>
                  {filters.map((f) => (
                    <button key={f} className="flex items-center gap-1 rounded-full border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      {f}
                      <ChevronDown className="h-3.5 w-3.5 text-gray-400" />            
                    </button>
                  ))}
                </div>
              </div>
    )
}