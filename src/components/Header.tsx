"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavLinks } from "@/components/NavLinks";

export function Header() {
  const pathname = usePathname();

  if (pathname === "/") {
    return null;
  }

  return (
    <header className="site-header">
      <Link href="/" className="site-logo">
        <span aria-hidden="true">←</span> back to the willows
      </Link>
      <NavLinks />
    </header>
  );
}
