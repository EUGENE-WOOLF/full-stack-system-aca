import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Geist_Mono } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { DesktopSidebar, MobileSidebar } from "@/components/Sidebar";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RAS.DEVCAMP — Developer Bootcamp",
  description:
    "A 10-week developer bootcamp focused on full-stack engineering. Build, ship, run.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#0a0a0a] text-[#f9fafb]">
        <Navbar />

        <div className="mx-auto max-w-[1400px] px-4 pt-[72px] sm:px-6 lg:px-8">
          <div className="flex gap-0">
            {/* Desktop sidebar — left column, hidden below xl */}
            <div className="hidden xl:block">
              <DesktopSidebar />
            </div>

            {/* Main content */}
            <main
              id="main-content"
              className="min-w-0 flex-1 py-6 sm:py-8 xl:pl-8"
            >
              {/* Mobile/tablet collapsible progress tracker */}
              <div className="xl:hidden">
                <MobileSidebar />
              </div>

              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
