// The willow scene, faded into the paper, across the top of each page.
export function PageBanner({
  title,
  kicker,
  id,
}: {
  title: string;
  kicker?: string;
  id: string;
}) {
  return (
    <header className="page-banner">
      <div className="page-banner-photo" aria-hidden="true" />
      <div className="page-banner-text">
        {kicker && <p className="page-kicker">{kicker}</p>}
        <h1 id={id}>{title}</h1>
      </div>
    </header>
  );
}
