"use client";

import { Inter } from "next/font/google";
import { usePathname } from "next/navigation";
import Head from "next/head"; // Import Head
import Navbar from "@/components/Navbar/Navbar";
import "./globals.css";
import Footer from "@/components/Footer/Footer";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({ children }) {
  const pathname = usePathname();
  
  // Check if the current path is the homepage
  const isMainPage = pathname === "/";

  return (
    <html lang="en">
       
      <body className={inter.className}>
        <Navbar isMainPage={isMainPage} />
        <div>
          <main style={{ flex: "1", zIndex: 1 }}>
            {children}
          </main>
          <Footer style={{ zIndex: 1 }} />
        </div>
      </body>
    </html>
  );
}
