import type { ReactNode } from "react";
export function Section({
  name,
  children,
}: {
  name: string;
  children: ReactNode;
}) {
  return (
    <section className="wrap blockSection" id={name.toLowerCase()}>
      <h2>
        {name}
        <span>.</span>
      </h2>
      {children}
    </section>
  );
}
