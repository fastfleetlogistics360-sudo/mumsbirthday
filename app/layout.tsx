import type { Metadata } from "next";
import "./globals.css";
import "./scroll.css";
import "./photos.css";
import "./responsive.css";
import "./mobile-scrub.css";
import "./family-messages.css";
import "./landing-countdown.css";
import "./family-layout.css";
import "./blessing.css";

export const metadata: Metadata = {
  title: "MY EVERYTHING | A Letter From A Son To His Mother",
  description: "A personal birthday tribute — a cinematic letter of love, gratitude and prayers from a son to his mother.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
