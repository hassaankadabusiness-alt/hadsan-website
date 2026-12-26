import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
const font = Manrope({ subsets: ["latin"], variable: "--font" });
const title = "HADSAN | Website and Mobile App Development";
const description = "HADSAN builds mobile apps, websites, online stores and custom software for individuals, startups and businesses.";
export const metadata: Metadata = { title, description, openGraph: { title, description, type: "website", siteName: "HADSAN" } };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={font.variable} data-scroll-behavior="smooth"><body>{children}</body></html>;
}
