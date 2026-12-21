import { MapPin, ArrowUpRight, FileText } from "lucide-react";
import { Landscape } from "./Landscape";
export function Hero({ preview }: { preview: () => void }) {
  return (
    <section id="home">
      <div className="wrap relative">
        <Landscape />
        <img
          className="portrait"
          src="images/Anir.webp" // anir-chanda.jpg
          alt="Anir Chanda"
          width="480"
          height="480"
        />
        <div className="intro relative">
          <div className="flex gap-2 items-center location">
            <MapPin /> Dhaka, Bangladesh
          </div>
          <h1>
            Anir <em>Chanda</em>
          </h1>
          <h3>
            Business Analyst <span> & </span> CSE Graduate
          </h3>
          <p>
            I use data and code to solve business problems, from preparing
            property preservation bids to analyzing public sentiment.
          </p>
          <div className="flex flex-wrap gap-3">
            <a className="btn solid" href="#projects">
              View projects <ArrowUpRight />
            </a>
            <button className="btn" onClick={preview}>
              <FileText /> View CV
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
