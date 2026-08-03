import { hero, site } from "@/data/content";

export function Hero() {
  return (
    <section id="top" className="section hero" aria-labelledby="hero-heading">
      <p className="eyebrow">{site.role}</p>
      <h1 id="hero-heading">{hero.headline}</h1>
      <p className="lede">{hero.subhead}</p>
      <div className="cta-row">
        <a className="cta cta-primary" href={hero.primaryCta.href}>
          {hero.primaryCta.label}
        </a>
        <a className="cta cta-secondary" href={hero.secondaryCta.href}>
          {hero.secondaryCta.label}
        </a>
      </div>
    </section>
  );
}
