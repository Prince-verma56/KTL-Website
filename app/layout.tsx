import type { Metadata, Viewport } from "next";
import { Figtree, Kanit, Kaushan_Script } from "next/font/google";
import { SmoothScroll } from "@/components/animations/smooth-scroll";
import { introScript } from "@/lib/intro";
import "lenis/dist/lenis.css";
import "./globals.css";

const kanit = Kanit({
  variable: "--font-kanit",
  subsets: ["latin"],
  weight: ["600", "800", "900"],
  style: "italic",
});

const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });

const kaushan = Kaushan_Script({
  variable: "--font-kaushan",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "KTL Bite’s | Street-style momos, snacks and more in Mathura",
  description:
    "Momos, kurkure momos, snacks and cold coffee, prepared fresh for every food lover in Mathura. See the full menu with prices. Coming soon to Township Mathura.",
};

export const viewport: Viewport = { themeColor: "#faf6f0" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      // The intro script sets data-intro before React hydrates.
      suppressHydrationWarning
      className={`${kanit.variable} ${figtree.variable} ${kaushan.variable} antialiased`}
    >
      {/* Browser extensions often add attributes to body. */}
      <body suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
