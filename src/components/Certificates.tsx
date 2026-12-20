import { certificates } from "../data/profile";
import { Section } from "./Section";
import { Collection } from "./Collection";
import { Expand } from "lucide-react";
export function Certificates({
  preview,
}: {
  preview: (index: number) => void;
}) {
  return (
    <Section name="Certificates">
      <Collection
        label="certificates"
        items={certificates.map(([file, title, issuer], i) => (
          <button key={file} className="text-left" onClick={() => preview(i)}>
            <img
              loading="lazy"
              className="bg-white w-full aspect-video object-contain mb-5"
              alt=""
              src={file + ".webp"}
            />
            <Expand className="float-right" />
            <strong>{title}</strong>
            <small>{issuer}</small>
          </button>
        ))}
      />
      <p className="text-center mt-6">
        Additional training in Python Django at Universe IT, 2023.
      </p>
    </Section>
  );
}
