"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "@/components/store-provider";
import { M4MLockup } from "@/components/brand-logo";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/#offers", label: "Offers" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const { totalCount, setIsCartOpen } = useStore();
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-8">
        <Link
          href="/"
          aria-label="M4M Made For Men — Home"
          className="outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <M4MLockup variant="light" compact showTagline />
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 text-[11px] font-medium tracking-[0.16em] uppercase text-muted-foreground md:flex"
        >
          {LINKS.map((link) => {
            const active = link.href === "/" ? pathname === "/" : pathname?.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-colors hover:text-foreground ${active ? "text-foreground font-semibold" : ""}`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="/shop"
            className="text-[11px] font-medium tracking-[0.12em] uppercase text-muted-foreground hover:text-foreground md:hidden"
          >
            Shop
          </Link>
          <Link
            href="/contact"
            className="text-[11px] font-medium tracking-[0.12em] uppercase text-muted-foreground hover:text-foreground md:hidden"
          >
            Contact
          </Link>
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label={`Open shopping bag (${totalCount} items)`}
            className="inline-flex items-center gap-1.5 text-[12px] font-medium tracking-[0.12em] uppercase text-foreground transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
          >
            <span>Bag</span>
            <span className="font-mono text-[11px] text-[#D62839]">
              ({String(totalCount).padStart(2, "0")})
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
