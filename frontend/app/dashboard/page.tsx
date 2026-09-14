"use client";

import dynamic from "next/dynamic";
import type { CSSProperties } from "react";

import Header from "../../components/Header";
import { StationProvider } from "@/app/contexts/StationContext";
import { SidebarProvider } from "@/components/ui/sidebar";

const Map = dynamic(() => import("../../components/SwGwMapLayout"), {
  ssr: false,
});

const AppSidebar = dynamic(
  () => import("../../components/AppSidebar").then((mod) => mod.AppSidebar),
  {
    ssr: false,
  },
);

export default function Home() {
  return (
    <StationProvider>
      <SidebarProvider
        className="flex h-dvh min-h-0 w-full flex-col overflow-hidden"
        style={
          {
            "--sidebar-width": "clamp(18rem, 28vw, 24rem)",
          } as CSSProperties
        }
      >
        <Header />

        <div className="relative flex min-h-0 flex-1 overflow-hidden">
          <div className="relative min-w-0 flex-1">
            <Map />
          </div>

          <AppSidebar />
        </div>
      </SidebarProvider>
    </StationProvider>
  );
}
