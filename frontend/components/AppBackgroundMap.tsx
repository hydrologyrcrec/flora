"use client";

import dynamic from "next/dynamic";

const MapViewer = dynamic(() => import("./updated-ui/map-viewer/map-viewer"), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-[#0e1212]" />,
});

export default function AppBackgroundMap() {
  return (
    <div className="absolute inset-0 z-0">
      <MapViewer />
    </div>
  );
}
