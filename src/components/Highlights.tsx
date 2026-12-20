import {
  GraduationCap,
  Languages,
  ChartNoAxesCombined,
  Layers,
} from "lucide-react";
import { projects } from "../data/profile";
export function Highlights() {
  return (
    <div className="wrap stats grid grid-cols-2 md:grid-cols-4">
      {(
        [
          [GraduationCap, "BRAC University", "BSc in CSE"],
          [Layers, projects.length + " projects", "Academic work"],
          [Languages, "IELTS 7.0", "Overall band"],
          [ChartNoAxesCombined, "GRE 317", "Verbal + Quant"],
        ] as const
      ).map(([Icon, title, label]) => (
        <div key={title}>
          <Icon />
          <div>
            <strong>{title}</strong>
            <small>{label}</small>
          </div>
        </div>
      ))}
    </div>
  );
}
