"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";

import RequestCard from "./RrquestCard";
import FriendListCard from "./FriendListCard";
const friends = [
  {
    id: 1,
    image: "/assets/images/img1.png",
    name: "Steve Jobs",
    role: "CEO of Apple",
    time: "5 minute ago",
    online: false,
  },
  {
    id: 2,
    image: "/assets/images/img2.png",
    name: "Ryan Roslansky",
    role: "CEO of Linkedin",
    online: true,
  },
  {
    id: 3,
    image: "/assets/images/img3.png",
    name: "Dylan Field",
    role: "CEO of Figma",
    online: true,
  },
  {
    id: 4,
    image: "/assets/images/img4.png",
    name: "Steve Jobs",
    role: "CEO of Apple",
    time: "5 minute ago",
    online: false,
  },
  {
    id: 5,
    image: "/assets/images/img5.png",
    name: "Ryan Roslansky",
    role: "CEO of Linkedin",
    online: true,
  },
  {
    id: 6,
    image: "/assets/images/img6.png",
    name: "Dylan Field",
    role: "CEO of Figma",
    online: true,
  },
  {
    id: 7,
    image: "/assets/images/img7.png",
    name: "Dylan Field",
    role: "CEO of Figma",
    online: true,
  },
  {
    id: 8,
    image: "/assets/images/img8.png",
    name: "Steve Jobs",
    role: "CEO of Apple",
    time: "5 minute ago",
    online: false,
  },
];

export default function RightSide() {
  const [search, setSearch] = useState("");

  const filteredFriends = useMemo(() => {
    const value = search.trim().toLowerCase();

    if (!value) {
      return friends;
    }

    return friends.filter((friend) => {
      return (
        friend.name.toLowerCase().includes(value) ||
        friend.role.toLowerCase().includes(value)
      );
    });
  }, [search]);

  return (
    <aside className="hidden lg:col-span-3 lg:block">
      <div className="rounded-md bg-white p-6 text-[#112032] transition-colors dark:bg-[#112032] dark:text-white">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-semibold">You Might Like</h2>

          <button
            type="button"
            className="text-sm text-[#1890FF] transition hover:text-[#1684E3]"
          >
            See All
          </button>
        </div>

        <RequestCard
          image="/assets/images/Avatar.png"
          name="Radovan SkillArena"
          role="Founder & CEO at Trophy"
        />
      </div>

      <div className="mt-4 rounded-md bg-white p-6 text-[#112032] transition-colors dark:bg-[#112032] dark:text-white">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-semibold">Your Friends</h2>

          <button
            type="button"
            className="text-sm text-[#1890FF] transition hover:text-[#1684E3]"
          >
            See All
          </button>
        </div>

        <div
          className={`mb-5 flex items-center rounded-full border px-3 transition-colors ${
            search
              ? "border-[#1890FF] bg-white dark:bg-[#232E42]"
              : "border-transparent bg-[#F6F6F6] focus-within:border-[#1890FF] focus-within:bg-white dark:bg-[#232E42] dark:focus-within:bg-[#232E42]"
          }`}
        >
          <Search
            size={17}
            className="shrink-0 text-[#999] dark:text-[#A7B0BE]"
          />

          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="input search text"
            className="h-11 min-w-0 w-full bg-transparent px-3 text-sm text-[#112032] outline-none placeholder:text-[#999] dark:text-white dark:placeholder:text-[#8B95A5]"
          />
        </div>

        {filteredFriends.length > 0 ? (
          filteredFriends.map((friend) => (
            <FriendListCard
              key={friend.id}
              image={friend.image}
              name={friend.name}
              role={friend.role}
              time={friend.time}
              online={friend.online}
            />
          ))
        ) : (
          <p className="py-5 text-center text-sm text-[#999] dark:text-[#A7B0BE]">
            No friends found
          </p>
        )}
      </div>
    </aside>
  );
}
