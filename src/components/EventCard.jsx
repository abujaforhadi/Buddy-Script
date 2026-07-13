import Image from "next/image";
import Link from "next/link";

export default function EventCard({ event }) {
  const {
    id,
    image,
    day,
    month,
    title,
    peopleGoing,
  } = event;

  return (
    <Link
      href={`/event/${id}`}
      className="mb-6 block overflow-hidden rounded-md bg-white shadow-sm last:mb-0 dark:bg-[#0D2134]"
    >
      <div className="relative h-[180px] w-full overflow-hidden rounded-md">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 1024px) 100vw, 300px"
          className="object-cover"
        />
      </div>

      <div className="flex items-center gap-4 px-3 py-5">
        <div className="flex h-[80px] w-[60px] shrink-0 flex-col items-center justify-center rounded bg-[#10CE8B] text-white">
          <p className="text-[20px] font-bold leading-none">
            {day}
          </p>

          <p className="mt-2 text-[18px] font-medium leading-none">
            {month}
          </p>
        </div>

        <div className="min-w-0">
          <h4 className="  text-[#111] dark:text-white">
            {title}
          </h4>
        </div>
      </div>

      <hr className="border-[#EEEEEE] dark:border-[#536171]" />

      <div className="flex items-center justify-between px-5 py-4">
        <p className="text-sm  text-[#B0B0B0] dark:text-[#748091]">
          {peopleGoing} People Going
        </p>

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
          className="rounded border border-[#1890FF] px-5 py-1 text-[16px] font-medium text-[#1890FF] transition hover:bg-[#1890FF] hover:text-white"
        >
          Going
        </button>
      </div>
    </Link>
  );
}