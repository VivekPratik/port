import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Vivek Pratik | Creative Developer Portfolio",
  description: "A high-end scrollytelling portfolio showcasing digital experiences bridging design and engineering.",
};

import CustomCursor from "@/components/CustomCursor";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} antialiased bg-[#121212] selection:bg-white selection:text-black`}>
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
