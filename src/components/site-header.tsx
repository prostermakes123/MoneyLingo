"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Penny } from "@/components/penny";
import { brand } from "@/config/brand";

const links = [
  { href: "/learn", label: "Learn" },
  { href: "/simulations", label: "Simulators" },
  { href: "/achievements", label: "Achievements" },
  { href: "/profile", label: "Profile" },
  { href: "/curriculum", label: "Curriculum" },
  { href: "/educators", label: "Educators" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header
      className="sticky top-0 z-40 border-b-2 border-line bg-white"
      onKeyDown={(e) => e.key === "Escape" && close()}
    >
      <div className="wrap flex min-h-16 flex-wrap items-center justify-between gap-x-8">
        <Link href="/" onClick={close} className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-navy">
          <Penny className="size-9" />
          {brand.name}
        </Link>
        <button
          type="button"
          className="grid size-11 cursor-pointer place-items-center rounded-xl text-navy lg:hidden"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
        <nav
          id="site-nav"
          aria-label="Main"
          className={`${open ? "flex" : "hidden"} w-full flex-col pb-3 lg:flex lg:w-auto lg:flex-row lg:gap-1 lg:pb-0`}
        >
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={close}
              aria-current={pathname.startsWith(href) ? "page" : undefined}
              className="rounded-xl px-4 py-3 font-semibold text-muted hover:bg-ground hover:text-navy aria-[current=page]:bg-green-wash aria-[current=page]:text-green-ink lg:py-2"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
