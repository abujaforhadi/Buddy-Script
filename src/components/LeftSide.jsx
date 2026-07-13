import React from "react";
import {
  BookOpen,
  BarChart3,
  UserRoundPlus,
  Bookmark,
  Users,
  Gamepad2,
  Settings,
  Save,
} from "lucide-react";

import PersonCard from "./PersonCard";
import Events from "./Events";

const exploreItems = [
  {
    name: "Learning",
    icon: BookOpen,
    isNew: true,
  },
  {
    name: "Insights",
    icon: BarChart3,
  },
  {
    name: "Find friends",
    icon: UserRoundPlus,
  },
  {
    name: "Bookmarks",
    icon: Bookmark,
  },
  {
    name: "Group",
    icon: Users,
  },
  {
    name: "Gaming",
    icon: Gamepad2,
    isNew: true,
  },
  {
    name: "Settings",
    icon: Settings,
  },
  {
    name: "Save post",
    icon: Save,
  },
];

export default function LeftSide() {
  return (
    <aside className="hidden lg:col-span-3 lg:block">
      <div className="rounded-md bg-white p-6 transition-colors dark:bg-[#112032]">
        <h2 className="mb-6 text-lg font-semibold text-[#212121] dark:text-white">
          Explore
        </h2>

        <div className="space-y-5">
          {exploreItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                type="button"
                className="flex w-full items-center justify-between text-[#666666] transition hover:text-[#1890FF] dark:text-[#D0D5DD] dark:hover:text-[#1890FF]"
              >
                <span className="flex items-center gap-4 cursor-pointer">
                  <Icon
                    size={21}
                    strokeWidth={1.7}
                  />

                  <span className="text-sm font-medium">
                    {item.name}
                  </span>
                </span>

                {item.isNew && (
                  <span className="rounded-md bg-[#0ACF83] px-2 py-0.5 text-xs font-medium text-white">
                    New
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 rounded-md bg-white p-6 transition-colors dark:bg-[#112032]">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-semibold text-[#212121] dark:text-white">
            Suggested People
          </h2>

          <button
            type="button"
            className="text-sm text-[#1890FF] hover:text-[#1684E3]"
          >
            See All
          </button>
        </div>

        <PersonCard
          image="/assets/images/people1.png"
          name="Steve Jobs"
          role="CEO of Apple"
        />

        <PersonCard
          image="/assets/images/people2.png"
          name="Ryan Roslansky"
          role="CEO of Linkedin"
        />

        <PersonCard
          image="/assets/images/people3.png"
          name="Dylan Field"
          role="CEO of Figma"
        />
      </div>
      <div className="mt-4 rounded-md bg-white p-6 transition-colors dark:bg-[#112032]">
       <Events/>
      </div>
    </aside>
  );
}