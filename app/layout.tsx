import type { Metadata } from "next";
import { Geist, Geist_Mono, Gochi_Hand, Inter_Tight } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/components/store-provider";
import { SiteShell } from "@/components/site-shell";
import TuckPileFooter from "@/components/ui/tuck-pile-footer";
import { STORE_INFO } from "@/lib/products";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const gochiHand = Gochi_Hand({
  variable: "--font-gochi-hand",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: {
    default: "M4M Made For Men — Wear the Trend | Pupri, Bihar",
    template: "%s · M4M Made For Men",
  },
  description: STORE_INFO.description,
  openGraph: {
    title: "M4M Made For Men — Wear the Trend",
    description:
      "Premium men's wear store at Style Bazaar Mall, Near Bus Stand Rd, Pupri, Bihar 843320. Shirts, t-shirts, jeans, kurta sets, sherwani & 3-piece suits.",
    type: "website",
    images: ["/images/brand/m4m-emblem.jpg"],
  },
};

const FOOTER_COLUMNS = [
  {
    title: "Shop",
    links: [
      { label: "Home", href: "/" },
      { label: "Shop All", href: "/shop", badge: "10" },
      { label: "Deals & Offers", href: "/#offers" },
      { label: "Checkout", href: "/checkout" },
    ],
  },
  {
    title: "Store",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact & Map", href: "/contact" },
      { label: "Instagram @m4m.pupri", href: STORE_INFO.instagram },
      { label: "Google Directions", href: STORE_INFO.mapsUrl },
    ],
  },
  {
    title: "Pupri Flagship",
    links: [
      { label: "093415 83477", href: `tel:${STORE_INFO.phoneTel}` },
      { label: "WhatsApp Enquiry", href: `https://wa.me/${STORE_INFO.whatsapp}` },
      { label: "5.0 ★ (23 Reviews)", href: STORE_INFO.mapsUrl },
      { label: "BillZila Store OS", href: "/admin" },
    ],
  },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${interTight.variable} ${gochiHand.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <StoreProvider>
          <SiteShell
            footer={
              <TuckPileFooter
                headline={["Made For Men.", "Wear the trend."]}
                intro="Style Bazaar Mall, Near Bus Stand Rd, Pupri, Bihar 843320 · Rated 5.0 ★ on Google."
                note={["M4M Made For Men", "Pupri, Bihar 843320", "Call: 093415 83477"]}
                email={STORE_INFO.email}
                columns={FOOTER_COLUMNS}
                tagline={["Pupri's Finest.", "Made For Men.", "Wear the trend."]}
                height="auto"
              />
            }
          >
            {children}
          </SiteShell>
        </StoreProvider>
      </body>
    </html>
  );
}
