import EventSection from "./events";
import { useQuery } from "@tanstack/react-query";
import type { ApiEvent } from "./eventscard";
import Header from "./header";
import NavTabs from "./navs";
import FilterBar from "./filters";
import DiscoverCard, { DiscoverSection } from "./discovercard";

async function fetchEvents(): Promise<ApiEvent[]> {
  const res = await fetch("https://api.chowdeck.com/customer/event");
  if (!res.ok) throw new Error("Could not load events");
  const json = await res.json();
  return json.data;                 // ← the array lives under `data`
}

export function Welcome() {
  const { data: events, isLoading, error } = useQuery({ queryKey: ["events"], queryFn: fetchEvents });
  return (
    <div className="bg-white">
      {/* Header bar */}
      <Header />
      {/* Nav tabs */}
      <NavTabs />
      {/* Filter bar */}
      <FilterBar />
{isLoading && <p className="mx-auto max-w-7xl px-6 py-6">Loading events…</p>}
{error && <p className="mx-auto max-w-7xl px-6 py-6 text-red-500">Could not load events</p>}
{events && (
  <>
    <EventSection title="Featured"           events={events.slice(0, 4)} />
    <EventSection title="Happening near you" events={events.slice(1, 5)} />
    <DiscoverSection events={events.slice(0, 6)} />
    <EventSection title="Categories"         events={events.slice(3, 8)} />
  </>
)}
    </div>
  );
}