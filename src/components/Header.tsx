"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/data/content";
import { NavLinks } from "@/components/NavLinks";

export function Header() {
  const pathname = usePathname();

  if (pathname === "/") {
    return null;
  }

  return (
    <header className="site-header">
      <Link href="/" className="site-logo">
        {site.name}
      </Link>
      <NavLinks />
    </header>
  );
}
