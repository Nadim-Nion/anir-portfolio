import { skills } from "../data/profile";
import { Section } from "./Section";
export function Skills() {
  return (
    <Section name="Skills">
      <div className="cards">
        {skills.map(([name, ...tags]) => (
          <article key={name}>
            <h3>{name}</h3>
            <div className="flex gap-2 flex-wrap mt-5">
              {tags.map((t) => (
                <small className="tag" key={t}>
                  {t}
                </small>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
