import Image from "next/image";

export default function FriendListCard({
  image,
  name,
  role,
  time,
  online = false,
}) {
  return (
    <div className="flex min-h-[58px] items-center gap-4">
      <Image
        src={image}
        alt={name}
        width={52}
        height={52}
        className="h-[52px] w-[52px] shrink-0 rounded-full object-cover"
      />

      <div className="min-w-0 flex-1">
        <h3 className="truncate   text-[#222] dark:text-white">
          {name}
        </h3>

        <p className="mt-1 truncate text-sm text-[#666] dark:text-white">
          {role}
        </p>
      </div>

      <div className="shrink-0">
        {online ? (
          <span className="block h-4 w-4 rounded-full border-[3px] border-white bg-[#10CE8B] dark:border-white" />
        ) : (
          <span className="whitespace-nowrap text-sm text-[#999] dark:text-[#748091]">
            {time}
          </span>
        )}
      </div>
    </div>
  );
}