import "leaflet/dist/leaflet.css";
import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "FloRA",
  icons: {
    icon: "/icon.ico", // This is required
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
