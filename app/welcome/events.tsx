import EventCard, { type ApiEvent } from "./eventscard";

export default function EventSection({ title, events }: { title: string; events: ApiEvent[] }) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-900">{title}</h2>
        <a href="#" className="text-sm font-medium text-green-600 hover:underline">View more →</a>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {events.map((event) => <EventCard key={event.id} event={event} />)}
      </div>
    </section>
  );
}