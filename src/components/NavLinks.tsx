"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/data/content";

export function NavLinks() {
  const pathname = usePathname();

  return (
    <nav className="site-nav" aria-label="Primary">
      {nav.map((item) => {
        const isActive =
          pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={isActive ? "is-active" : undefined}
            aria-current={isActive ? "page" : undefined}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
