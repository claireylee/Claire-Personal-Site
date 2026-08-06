import { hobbies } from "@/data/content";

export function Hobbies() {
  return (
    <section className="section page-section" aria-labelledby="hobbies-heading">
      <h1 id="hobbies-heading">{hobbies.heading}</h1>
      <p className="section-intro">{hobbies.intro}</p>
      <ul className="hobby-list">
        {hobbies.items.map((item) => (
          <li key={item.title} className="hobby-item">
            <h2>{item.title}</h2>
            <p>{item.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
