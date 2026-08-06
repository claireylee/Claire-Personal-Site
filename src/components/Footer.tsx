"use client";

import { usePathname } from "next/navigation";
import { site } from "@/data/content";

export function Footer() {
  const pathname = usePathname();

  if (pathname === "/") {
    return null;
  }

  return (
    <footer className="site-footer">
      <p>
        © {new Date().getFullYear()} {site.name}
      </p>
    </footer>
  );
}
