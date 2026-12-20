import { exams } from "../data/exam";
import { ExamLogo } from "./ExamLogo";

export function ScoreBreakdown() {
  return (
    <div className="wrap grid gap-5 pt-6 md:grid-cols-2">
      {exams.map((test) => (
        <article
          key={test.id}
          className="flex flex-col rounded-3xl border
            border-[var(--line)] bg-[var(--card)]
            p-5 sm:p-7 transition-all duration-300
            hover:border-[var(--green)] hover:shadow-lg"
        >
          {/* Examination header */}
          <div className="flex items-center gap-3">
            <ExamLogo id={test.id} />
            <h3>{test.name}</h3>
          </div>

          {/* Overall score */}
          <div className="my-5">
            <span className="text-4xl font-extrabold">
              {test.score}
            </span>

            {" / "}

            {test.max}

            <small>
              {test.id === "ielts"
                ? "Overall band"
                : "Verbal + Quantitative"}
            </small>
          </div>

          {/* Individual score breakdown */}
          <dl className="flex-1 space-y-4">
            {test.sections.map(([name, value, max]) => (
              <div
                key={name}
                className="grid grid-cols-[1fr_auto]
                  gap-2 text-sm font-semibold"
              >
                <dt>{name}</dt>

                <dd>
                  {value} / {max}
                </dd>

                {/* Score progress bar */}
                <dd
                  aria-hidden="true"
                  className="col-span-2 h-2 overflow-hidden
                    rounded-full bg-[var(--tint)]"
                >
                  <div
                    className="h-full rounded-full
                      bg-[var(--green)]
                      transition-all duration-700"
                    style={{
                      width: `${(Number(value) / max) * 100}%`,
                    }}
                  />
                </dd>
              </div>
            ))}
          </dl>

          {/* Examination date */}
          <small className="mt-6 border-t border-[var(--line)] pt-4">
            Test Date: {test.date}
          </small>
        </article>
      ))}
    </div>
  );
}
