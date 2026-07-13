"use client";

import {
  Bell,
  Home,
  Search,
  Users,
  LogOut,
  MessageCircle,
} from "lucide-react";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  clearUser,
  setUser,
} from "@/redux/features/auth/authSlice";

import { API_URL } from "@/config/api";

export default function Navbar() {
  const router = useRouter();
  const dispatch = useDispatch();

  const user = useSelector(
    (state) => state.auth.user
  );

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const token = localStorage.getItem("accessToken");

    if (!token) {
      router.replace("/login");
      return;
    }

    if (savedUser && !user) {
      try {
        dispatch(setUser(JSON.parse(savedUser)));
      } catch (error) {
        console.error(
          "Failed to parse user:",
          error
        );

        localStorage.removeItem("user");
      }
    }
  }, [dispatch, router, user]);

  const getHeaders = () => {
    const token = localStorage.getItem("accessToken");

    return token
      ? {
          Authorization: `Bearer ${token}`,
        }
      : {};
  };

  const logout = async () => {
    try {
      await fetch(`${API_URL}/auth/logout`, {
        method: "POST",
        credentials: "include",
        headers: getHeaders(),
      });
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("user");

      dispatch(clearUser());

      router.replace("/login");
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5E7EB] bg-white transition-colors dark:border-[#26364B] dark:bg-[#112032]">
      <div className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between px-4">
        <Image
          src="/assets/images/logo.svg"
          alt="Buddy Script"
          width={160}
          height={48}
          priority
          className="h-auto w-[160px]"
        />

        <div className="hidden w-1/3 items-center rounded-full border border-transparent bg-[#F6F6F6] px-4 transition focus-within:border-[#1890FF] focus-within:bg-white focus-within:ring-1 focus-within:ring-[#1890FF] md:flex dark:bg-[#232E42] dark:focus-within:bg-[#232E42]">
          <Search
            size={18}
            className="text-[#666] dark:text-[#1890FF]"
          />

          <input
            type="search"
            placeholder="input search text"
            className="h-11 w-full bg-transparent px-3 text-sm text-[#212121] outline-none placeholder:text-[#999] dark:text-white dark:placeholder:text-[#8B95A5]"
          />
        </div>

        <div className="flex items-center gap-5">
          <button
            type="button"
            className="flex h-[72px] items-center border-b-2 border-[#1890FF] px-2 text-[#1890FF]"
          >
            <Home size={21} />
          </button>

          <button
            type="button"
            className="hidden cursor-pointer text-[#666] transition hover:text-[#1890FF] sm:block dark:text-[#A7B0BE]"
          >
            <Users size={22} />
          </button>

          <button
            type="button"
            className="relative hidden cursor-pointer text-[#666] transition hover:text-[#1890FF] sm:block dark:text-[#A7B0BE]"
          >
            <Bell size={22} />

            <span className="absolute -top-2 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#1890FF] px-1 text-[10px] text-white">
              6
            </span>
          </button>

          <button
            type="button"
            className="relative hidden cursor-pointer text-[#666] transition hover:text-[#1890FF] sm:block dark:text-[#A7B0BE]"
          >
            <MessageCircle size={22} />

            <span className="absolute -top-2 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#1890FF] px-1 text-[10px] text-white">
              2
            </span>
          </button>

          <div className="flex items-center gap-3">
            <Image
              src="/assets/images/profile.png"
              alt="Profile"
              width={40}
              height={40}
              className="h-10 w-10 rounded-full object-cover"
            />

            <span className="hidden text-sm font-medium capitalize text-[#212121] md:block dark:text-white">
              {user
                ? `${user.firstName} ${user.lastName}`
                : "User"}
            </span>

            <button
              type="button"
              onClick={logout}
              title="Logout"
              className="text-[#666] transition hover:text-red-500 dark:text-[#A7B0BE] dark:hover:text-red-400"
            >
              <LogOut size={19} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}