import { HeartIcon } from "./icons";
import { formatPrice, formatDate } from "./format";
import type { ApiEvent } from "./eventscard";

// ONE card
export default function DiscoverCard({ event }: { event: ApiEvent }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-gray-200 p-3">
      <img src={event.cover_image_url} alt={event.name} className="h-14 w-14 shrink-0 rounded-xl object-cover" />
      <div className="min-w-0 flex-1">
        <h3 className="truncate font-semibold text-gray-900">{event.name}</h3>
        <p className="text-xs text-gray-500">{formatDate(event.starts_at)}</p>
        <p className="text-xs text-gray-500">{formatPrice(event)}</p>
      </div>
      <button className="shrink-0 text-gray-400 hover:text-gray-600">
        <HeartIcon className="h-4 w-4" />
      </button>
    </div>
  );
}

// THE SECTION (maps many cards)
export function DiscoverSection({ events }: { events: ApiEvent[] }) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-900">Discover</h2>
        <a href="#" className="text-sm font-medium text-green-600 hover:underline">View more →</a>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {events.map((e) => <DiscoverCard key={e.id} event={e} />)}
      </div>
    </section>
  );
}