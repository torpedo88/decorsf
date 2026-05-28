import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter, Cinzel } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Decor SF · Luxury Event Planner & Decoration",
  description:
    "Decor SF designs unforgettable events — weddings, galas, corporate and private celebrations — with bespoke decor, lighting and floral artistry.",
  keywords: [
    "event decoration",
    "wedding decor",
    "event planner",
    "luxury events",
    "Decor SF",
  ],
  openGraph: {
    title: "Decor SF · Luxury Event Planner",
    description: "Bespoke decoration for unforgettable events.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0806",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${inter.variable} ${cinzel.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
