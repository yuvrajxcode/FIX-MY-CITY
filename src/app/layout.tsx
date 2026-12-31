import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "leaflet/dist/leaflet.css";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "FIX MY CITY — See a problem. Report it. Track the change.",
    template: "%s · FIX MY CITY",
  },
  description:
    "FIX MY CITY is a civic platform that helps citizens report city issues and track how their city responds.",
  applicationName: "FIX MY CITY",
  keywords: [
    "civic tech",
    "civic engagement",
    "city complaints",
    "community reporting",
    "urban improvement",
  ],
};

export const viewport: Viewport = {
  themeColor: "#123C32",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} antialiased`}>
      <body className="min-h-dvh bg-ivory font-sans text-ink">
        {children}
      </body>
    </html>
  );
}
