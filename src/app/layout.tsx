import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import { AppProvider } from "@/lib/store";

export const metadata: Metadata = {
  title: "Khan Academy — Management Platform",
  description: "AI-powered Academy Management SaaS for Pakistan. Track students, teachers, attendance, results, and get AI pass predictions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <AppProvider>
          <div className="app-shell">
            <Sidebar />
            <div className="main-content">
              {children}
            </div>
          </div>
        </AppProvider>
      </body>
    </html>
  );
}
