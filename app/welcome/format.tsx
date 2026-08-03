import type { ApiEvent } from "./eventscard";

export function formatPrice(e: ApiEvent) {
  if (!e.has_paid_tickets) return "Free";
  return `From ₦${(e.min_ticket_price / 100).toLocaleString()}`;   // kobo → naira
}
export function formatDate(iso: string) {
  return new Date(iso).toLocaleString("en-NG", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
}