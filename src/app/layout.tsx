import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "BAHA Unisex Salon — Hair, Skin & Beauty Studio | Nandini Layout",
  description:
    "BAHA Unisex Salon in Nandini Layout, Bengaluru. Precision haircuts, hand-crafted hair colour, permanent smoothing treatments, facials, and grooming.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", cormorant.variable, jakarta.variable, "font-sans", inter.variable)}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-ground text-ink"
      >
        {children}
      </body>
    </html>
  );
}
