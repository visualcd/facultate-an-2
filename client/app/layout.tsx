import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/contexts/AuthContext";
import Navigation from "@/components/layout/Navigation";
import Sidebar from "@/components/layout/Sidebar";
import SkipNavigation from "@/components/layout/SkipNavigation";
import NetworkStatus from "@/components/common/NetworkStatus";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jurnal de Fitness și Nutriție",
  description: "Monitorizează-ți progresul în fitness și nutriție",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50`}
      >
        <AuthProvider>
          <NetworkStatus />
          <SkipNavigation />
          <div className="min-h-screen flex flex-col">
            {/* Navigation Bar */}
            <Navigation />
            
            <div className="flex flex-1">
              {/* Sidebar - Hidden on mobile, visible on tablet and desktop */}
              <Sidebar />
              
              {/* Main Content Area */}
              <main 
                id="main-content" 
                className="flex-1 md:ml-20 lg:ml-64"
                role="main"
                aria-label="Conținut principal"
              >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                  {children}
                </div>
              </main>
            </div>
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
