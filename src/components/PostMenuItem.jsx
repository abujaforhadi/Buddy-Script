import React from "react";

export default function PostMenuItem({ icon, text, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-4 rounded-md px-2 py-3 text-left transition hover:bg-[#F7F9FC] dark:hover:bg-[#1B2A3D]"
    >
      <span className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full bg-[#EAF3FF] text-[#1890FF] dark:bg-[#1B3550] dark:text-[#4DA3FF]">
        {icon}
      </span>

      <span className="text-[18px] font-semibold text-[#666666] dark:text-[#D0D5DD]">
        {text}
      </span>
    </button>
  );
}
