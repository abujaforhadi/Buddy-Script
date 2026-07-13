"use client";

import CenterCard from "@/components/CenterCard";
import LeftSide from "@/components/LeftSide";
import RightSide from "@/components/RightSide";

import { setUser } from "@/redux/features/auth/authSlice";
import { fetchPosts } from "@/redux/features/post/postSlice";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

export default function FeedPage() {
  const router = useRouter();
  const dispatch = useDispatch();

  useEffect(() => {
    const initializeFeed = () => {
      const token = localStorage.getItem("accessToken");
      const savedUser = localStorage.getItem("user");

      if (!token) {
        router.replace("/login");
        return;
      }

      if (savedUser) {
        try {
          dispatch(setUser(JSON.parse(savedUser)));
        } catch (error) {
          console.error("Invalid saved user:", error);

          localStorage.removeItem("user");
          localStorage.removeItem("accessToken");

          router.replace("/login");
          return;
        }
      }

      dispatch(fetchPosts());
    };

    initializeFeed();
  }, [dispatch, router]);

  return (
    <main className="h-[calc(100vh-72px)] overflow-hidden bg-[#F0F2F5] text-[#112032] transition-colors duration-300 dark:bg-[#1D2939] dark:text-white">
      <div className="mx-auto grid h-full max-w-[1320px] grid-cols-1 gap-4 px-4 py-4 lg:grid-cols-12">
        <div className="hidden h-full overflow-y-auto lg:col-span-3 lg:block">
          <LeftSide />
        </div>

        <div className="h-full overflow-y-auto lg:col-span-6">
          <CenterCard />
        </div>

        <div className="hidden h-full overflow-y-auto lg:col-span-3 lg:block">
          <RightSide />
        </div>
      </div>
    </main>
  );
}
