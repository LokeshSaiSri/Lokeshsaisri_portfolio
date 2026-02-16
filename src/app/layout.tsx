import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/ui/CustomCursor";
import ProgressSidebar from "@/components/ui/ProgressSidebar";

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lokesh Sai Sri | Full Stack & AI Developer",
  description: "Aspiring Full Stack Architect & AI Engineer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${jetBrainsMono.variable} antialiased bg-stark text-offblack font-mono selection:bg-cobalt selection:text-white cursor-none`}
      >
        <div className="noise-bg"></div>
        <CustomCursor />
        <ProgressSidebar />
        {children}
      </body>
    </html>
  );
}
