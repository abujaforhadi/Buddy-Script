import Image from "next/image";
import React from "react";

export default function PersonCard({ image, name, role }) {
  return (
    <div className="mb-5 flex justify-between items-center gap-3 last:mb-0">
      <div className="flex gap-3">
        <Image
          src={image}
          alt={name}
          width={45}
          height={45}
          className="h-[45px] w-[45px] rounded-full object-cover"
        />
        <div className="min-w-0 ">
          <h3 className="truncate text-sm font-semibold text-[#212121] transition-colors dark:text-white">
            {name}
          </h3>

          <p className="mt-1 truncate text-xs text-[#999] transition-colors dark:text-[#D0D5DD]">
            {role}
          </p>
        </div>
      </div>

      <button
        type="button"
        className="rounded-md bg-white dark:bg-[#1890FF] px-3 py-1 text-sm font-medium border border-gray-100 dark:border-[#1890FF] dark:text-white hover:text-white transition hover:bg-[#1684E3] cursor-pointer"
      >
        Connect
      </button>
    </div>
  );
}
