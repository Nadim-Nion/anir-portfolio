// import {
//   GraduationCap,
//   Languages,
//   ChartNoAxesCombined,
//   Layers,
// } from "lucide-react";
// import { projects } from "../data/profile";
// export function Highlights() {
//   return (
//     <div className="wrap stats grid grid-cols-2 md:grid-cols-4">
//       {(
//         [
//           [GraduationCap, "BRAC University", "BSc in CSE"],
//           [Layers, projects.length + " projects", "Academic work"],
//           [Languages, "IELTS 7.0", "Overall band"],
//           [ChartNoAxesCombined, "GRE 317", "Verbal + Quant"],
//         ] as const
//       ).map(([Icon, title, label]) => (
//         <div key={title}>
//           <Icon />
//           <div>
//             <strong>{title}</strong>
//             <small>{label}</small>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

import { GraduationCap, Layers } from "lucide-react";

import { projects } from "../data/profile";


import { ExamLogo } from "./ExamLogo";
import { ScoreBreakdown } from "./ScoreBreakdown";
import { exams } from "../data/exam";

export function Highlights() {
  return (
    <section aria-label="Academic highlights and test scores">

      {/* Academic highlights */}
      <div className="wrap stats grid grid-cols-2 md:grid-cols-4">

        {/* University */}
        <div>
          <GraduationCap />

          <div>
            <strong>BRAC University</strong>
            <small>BSc in CSE</small>
          </div>
        </div>

        {/* Academic projects */}
        <div>
          <Layers />

          <div>
            <strong>{projects.length} projects</strong>
            <small>Academic work</small>
          </div>
        </div>

        {/* IELTS and GRE highlights */}
        {exams.map((test) => (
          <div key={test.id}>
            <ExamLogo id={test.id} />

            <div>
              <strong>
                <span className="sr-only">
                  {test.id.toUpperCase()}{" "}
                </span>

                {test.score}
              </strong>

              <small>
                {test.id === "ielts"
                  ? "Overall band"
                  : "Verbal + Quant"}
              </small>
            </div>
          </div>
        ))}
      </div>

      {/* Detailed examination scores */}
      <ScoreBreakdown />
    </section>
  );
}

