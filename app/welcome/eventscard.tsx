import { HeartIcon } from "./icons";
import { formatPrice, formatDate } from "./format";

export type ApiEvent = {
  id: number;
  name: string;
  cover_image_url: string;
  starts_at: string;
  min_ticket_price: number;   // in kobo
  has_paid_tickets: boolean;
  category?: { name: string };
};

export default function EventCard({ event }: { event: ApiEvent }) {
  return (
    <div className="w-full">
      <div className="relative">
        <img src={event.cover_image_url} alt={event.name} className="h-44 w-full rounded-2xl object-cover" />
        <button className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-gray-700 shadow hover:bg-white">
           <HeartIcon className="h-4 w-4" />        
        </button>
      </div>
      <h3 className="mt-3 line-clamp-1 font-semibold text-gray-900">{event.name}</h3>
      <div className="mt-1 flex items-center gap-4 text-xs text-gray-500">
        <span>{formatPrice(event)}</span>
        <span>{formatDate(event.starts_at)}</span>
      </div>
    </div>
  );
}