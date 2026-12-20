import { schools } from "../data/profile";
import { Section } from "./Section";
export function Education() {
  return (
    <Section name="Education">
      {schools.map(([date, title, school]) => (
        <article className="row" key={title}>
          <small>{date}</small>
          <div>
            <h3>{title}</h3>
            <p>{school}</p>
          </div>
        </article>
      ))}
      <p>
        At BRAC University, I helped organize Computer Club events and worked on
        the animated short <i>Bablir Obak Jontr</i>.
      </p>
    </Section>
  );
}
