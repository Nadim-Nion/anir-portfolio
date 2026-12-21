import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Highlights } from "./components/Highlights";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { Education } from "./components/Education";
import { Certificates } from "./components/Certificates";
import { Contact } from "./components/Contact";
import { Preview } from "./components/Preview";
import { useState } from "react";
import { ProfessionalHighlights } from "./components/ProfessionalHighlights";
export default function App() {
  const [index, set] = useState<number | null>(null);
  return (
    <>
      <Header />
      <main>
        <Hero preview={() => set(-1)} />
        <Highlights />
        <Experience />
        <ProfessionalHighlights />
        <Projects />
        <Skills />
        <Education />
        <Certificates preview={set} />
      </main>
      <Contact />
      {index !== null && <Preview index={index} close={() => set(null)} />}
    </>
  );
}
