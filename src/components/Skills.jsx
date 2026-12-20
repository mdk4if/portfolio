import Section from "./Section";
import { SKILLS } from "../data";

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-5 sm:grid-cols-3">
        {Object.entries(SKILLS).map(([group, items]) => (
          <div
            key={group}
            className="rounded-xl border border-line bg-card p-5"
          >
            <h3 className="mb-3 font-medium text-lav">{group}</h3>
            <div className="flex flex-wrap gap-2">
              {items.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-line px-2.5 py-1 text-xs text-mist"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}