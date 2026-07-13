import Image from "next/image";

export default function RequestCard({ image, name, role }) {
  return (
    <div className="rounded-md bg-white p-1 dark:bg-[#112438]">
      <div className="flex items-center gap-5">
        <Image
          src={image}
          alt={name}
          width={64}
          height={64}
          className="h-16 w-16 shrink-0 rounded-full object-cover"
        />

        <div className="min-w-0">
          <h3 className="truncate  font-semibold text-[#112032] dark:text-white">
            {name}
          </h3>

          <p className="mt-2 truncate text-sm text-[#666] dark:text-white">
            {role}
          </p>
        </div>
      </div>

      <div className="mt-7 grid grid-cols-2 gap-4">
        <button
          type="button"
          className="h-14 rounded-xl border-2 border-[#1890FF]  text-[#112032] transition hover:bg-[#1890FF] dark:text-white"
        >
          Ignore
        </button>

        <button
          type="button"
          className="h-14 rounded-xl bg-[#3B82F6]  text-white transition hover:bg-[#2563EB]"
        >
          Follow
        </button>
      </div>
    </div>
  );
}
