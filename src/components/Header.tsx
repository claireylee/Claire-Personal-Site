import Link from "next/link";
import { site } from "@/data/content";
import { NavLinks } from "@/components/NavLinks";

export function Header() {
  return (
    <header className="site-header">
      <Link href="/" className="site-logo">
        {site.name}
      </Link>
      <NavLinks />
    </header>
  );
}
