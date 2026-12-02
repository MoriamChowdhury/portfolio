import { skills } from "@/data/portfolio";
import SectionTitle from "./SectionTitle";
import TiltCard from "./TiltCard";

export default function Skills() {
  return (
    <section id="skills" className="bg-surface/40 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle title="Skills" />

        <div className="grid gap-6 sm:grid-cols-2">
          {skills.map((group) => (
            <TiltCard key={group.category} className="h-full">
              <div className="h-full rounded-2xl border border-line bg-surface/80 p-6 backdrop-blur transition hover:border-brand-2/60">
                <h3 className="mb-5 text-lg font-semibold text-brand-2">
                  {group.category}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((s) => (
                    <li
                      key={s.name}
                      className="rounded-full border border-line bg-surface-2 px-3.5 py-1.5 text-sm"
                    >
                      {s.name}
                    </li>
                  ))}
                </ul>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}