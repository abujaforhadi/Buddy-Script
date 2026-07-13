"use client";
import { setUser } from "@/redux/features/auth/authSlice";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

export default function Home() {
   const router = useRouter();
    const dispatch = useDispatch();
  
    useEffect(() => {
      const initializeFeed = () => {
        const token = localStorage.getItem("accessToken");
  
        if (!token) {
          router.replace("/login");
          return;
        }
        else {
           router.replace("/feed");
          return;
        }

  
       
      };
  
      initializeFeed();
    }, [dispatch, router]);
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      
    </div>
  );
}
