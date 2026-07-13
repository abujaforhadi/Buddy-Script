import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

import StoreProvider from "./StoreProvider";
import ThemeProvider from "./ThemeProvider";
import Navbar from "@/components/Navbar";
import ThemeToggle from "@/components/ThemeToggle";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <StoreProvider>
          <ThemeProvider>
            <Navbar />

            {children}

            <ThemeToggle />
          </ThemeProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
