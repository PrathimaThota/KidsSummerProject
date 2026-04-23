import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Summer Activities Portal",
  description: "Explore summer assignments, sports, art and craft, and tours.",
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-b from-sky-100 via-amber-50 to-lime-100 text-slate-800">
        {children}
      </body>
    </html>
  );
}
