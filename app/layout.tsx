import type { Metadata } from "next";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Toast } from "@/components/Toast";
import CustomCursor from "@/components/CustomCursor";
import Loader from "@/components/Loader";

export const metadata: Metadata = {
  title: "CYBERBABY | Virtual Gallery",
  description: "Dark Romanticism & Minimalist UI 2026",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Loader />
        <SmoothScroll>{children}</SmoothScroll>
        <Toast />
        <CustomCursor />
      </body>
    </html>
  );
}
