import { roles } from "../data/profile";
import { Section } from "./Section";
export function Experience() {
  return (
    <Section name="Experience">
      {roles.map(([date, title, company, detail]) => (
        <article className="row" key={title}>
          <small>{date}</small>
          <div>
            <h3>{title}</h3>
            <span>{company}</span>
            <p>{detail}</p>
          </div>
        </article>
      ))}
    </Section>
  );
}
