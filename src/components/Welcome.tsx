import Link from "next/link";
import { site, welcome } from "@/data/content";

export function Welcome() {
  return (
    <section className="section welcome" aria-labelledby="welcome-heading">
      <p className="eyebrow">{welcome.greeting}</p>
      <h1 id="welcome-heading">{welcome.headline}</h1>
      <p className="lede">{welcome.subhead}</p>
      <p className="welcome-role">{site.role}</p>
      <div className="cta-row">
        <Link className="cta cta-primary" href={welcome.primaryCta.href}>
          {welcome.primaryCta.label}
        </Link>
        <Link className="cta cta-secondary" href={welcome.secondaryCta.href}>
          {welcome.secondaryCta.label}
        </Link>
      </div>
    </section>
  );
}
