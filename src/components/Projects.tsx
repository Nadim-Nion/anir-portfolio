// import { projects } from "../data/profile";
// import { Section } from "./Section";
// import { Collection } from "./Collection";
// export function Projects() {
//   return (
//     <Section name="Projects">
//       <Collection
//         label="projects"
//         items={projects.map(([title, area, text]) => (
//           <article key={title}>
//             <small className="block mb-4">{area}</small>
//             <h3>{title}</h3>
//             <p>{text}</p>
//           </article>
//         ))}
//       />
//     </Section>
//   );
// }

import { projects } from "../data/profile";
import { Section } from "./Section";

export function Projects() {
  return (
    <Section name="Projects">
      <div className="cards">
        {projects.map(([title, area, text]) => (
          <article key={title}>
            <small className="block mb-4">{area}</small>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}