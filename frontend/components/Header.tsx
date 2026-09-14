"use client";

import { useRouter } from "next/navigation";

import { apiUrl } from "./ApiUrl1";
import { SidebarTrigger } from "@/components/ui/sidebar";

export default function Header() {
  const router = useRouter();

  const handleDrawClick = () => {
    const drawBtn = document.querySelector(
      ".leaflet-draw-toolbar a.leaflet-draw-draw-polygon",
    ) as HTMLElement | null;

    drawBtn?.click();
  };

  const handleSignout = async () => {
    await apiUrl.post(`/api/auth/logout`, {
      credentials: "include",
    });

    const response = await fetch("/api/clear-cookies", {
      method: "POST",
    });

    if (response.ok) {
      const data = await response.json();

      if (data.success) {
        router.push("/");
      }
    }
  };

  return (
    <header className="z-30 flex h-16 w-full shrink-0 items-center justify-between bg-[#076b8d] px-3 text-white sm:px-4">
      <h1 className="text-2xl sm:text-3xl">Flora</h1>

      <div className="flex items-center gap-2 sm:gap-4">
        <button
          className="cursor-pointer rounded bg-[#007bff] px-2 py-2 text-sm text-white hover:bg-[#0056b3] sm:px-3 sm:text-base"
          onClick={handleDrawClick}
        >
          <span className="hidden sm:inline">Draw a Polygon</span>

          <span className="sm:hidden">Draw</span>
        </button>

        <button
          className="cursor-pointer rounded bg-red-600 px-2 py-2 text-sm text-white hover:bg-red-700 sm:px-3 sm:text-base"
          onClick={handleSignout}
        >
          Sign out
        </button>

        <SidebarTrigger className="size-11 text-white hover:bg-white/10 hover:text-white md:hidden" />
      </div>
    </header>
  );
}
