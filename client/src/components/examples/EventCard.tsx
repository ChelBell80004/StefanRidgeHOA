import { EventCard } from "../EventCard";

export default function EventCardExample() {
  return (
    <div className="p-8 max-w-md">
      <EventCard
        title="Spring Community Cleanup"
        date={new Date(2025, 3, 15)}
        time="9:00 AM - 12:00 PM"
        location="Stefan Ridge Park"
        category="Community"
        description="Join your neighbors for our annual spring cleanup event. Bring gloves and enthusiasm!"
      />
    </div>
  );
}
