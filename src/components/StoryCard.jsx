import Image from "next/image";
import React from "react";

export default function StoryCard({ image, name, own = false }) {
  return (
    <div className="relative h-[165px] overflow-hidden rounded-[6px]">
      <Image src={image} alt={name} fill className="object-cover" />

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />

      {!own && (
        <div className="absolute top-3 right-3 h-8 w-8 overflow-hidden rounded-full border-2 border-white">
          <Image
            src="/assets/images/profile.png"
            alt="Profile"
            fill
            className="object-cover"
          />
        </div>
      )}

      {own && (
        <div className="absolute bottom-8 left-1/2 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border-2 border-white bg-[#1890FF] text-xl text-white">
          +
        </div>
      )}

      <p className="absolute right-2 bottom-3 left-2 truncate text-center text-[12px] font-medium text-white">
        {name}
      </p>
    </div>
  );
}
