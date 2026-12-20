import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
export function Collection({
  items,
  label,
}: {
  items: ReactNode[];
  label: string;
}) {
  const [all, set] = useState(false);
  return (
    <>
      <div className="cards">{all ? items : items.slice(0, 3)}</div>
      <button
        className="btn mx-auto mt-6"
        aria-expanded={all}
        onClick={() => set(!all)}
      >
        {all ? "Show less" : "All " + items.length + " " + label}
        <ChevronDown className={all ? "rotate-180" : ""} />
      </button>
    </>
  );
}
