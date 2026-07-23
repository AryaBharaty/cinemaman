import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Inter, Outfit } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dr. Moinuddin Mohammed | Film Director · Screenwriter · Storyteller",
  description: "Cinematic portfolio of Dr. Moinuddin Mohammed - Filmmaker, Screenwriter, and Storyteller.",
  openGraph: {
    title: "Dr. Moinuddin Mohammed",
    description: "Cinematic portfolio of Dr. Moinuddin Mohammed - Filmmaker, Screenwriter, and Storyteller.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Moinuddin Mohammed",
    description: "Filmmaker, Screenwriter, and Storyteller.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${playfair.variable} ${cormorant.variable} ${inter.variable} ${outfit.variable}`}>
      <body className="bg-cinema-black text-cinema-offwhite antialiased selection:bg-cinema-gold selection:text-cinema-black font-inter min-h-screen">
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
