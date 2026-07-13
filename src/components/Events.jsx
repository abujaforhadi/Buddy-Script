import Link from "next/link";
import EventCard from "./EventCard";

const events = [
  {
    id: 1,
    image: "/assets/images/feed_event1.png",
    day: "10",
    month: "Jul",
    title: "No more terrorism no more cry",
    peopleGoing: 17,
  },
  {
    id: 2,
    image: "/assets/images/feed_event1.png",
    day: "10",
    month: "Jul",
    title: "No more terrorism no more cry",
    peopleGoing: 17,
  },
];

export default function Events() {
  return (
    <div className="mt-4 rounded-md bg-white p-2 dark:bg-[#0D2134]">
      <div className="mb-6 flex items-center justify-between">
        <h4 className="text-[22px] font-semibold text-[#222] dark:text-white">
          Events
        </h4>

        <Link
          href="/event"
          className="text-sm font-medium text-[#1890FF]"
        >
          See all
        </Link>
      </div>

      <div>
        {events.map((event) => (
          <EventCard
            key={event.id}
            event={event}
          />
        ))}
      </div>
    </div>
  );
}