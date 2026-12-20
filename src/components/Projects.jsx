import { useMemo, useState } from "react";
import Section from "./Section";
import { PROJECTS } from "../data";

const tagColor = {
  lav: "text-lav border-lav/40",
  mint: "text-mint border-mint/40",
  peach: "text-peach border-peach/40",
  rose: "text-rose border-rose/40",
};

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const tags = useMemo(
    () => ["All", ...new Set(PROJECTS.map((project) => project.tag))],
    []
  );
  const shown =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.tag === filter);

  return (
    <Section id="projects" title="Projects">
      <div className="mb-6 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setFilter(tag)}
            aria-pressed={filter === tag}
            className={`rounded-full border px-3 py-1 text-sm transition ${
              filter === tag
                ? "border-mint bg-mint text-base"
                : "border-line hover:border-mint"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {shown.map((project) => (
          <a
            key={project.title}
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="block rounded-xl border border-line bg-card p-5 transition hover:-translate-y-1 hover:border-lav/60"
          >
            <div className="mb-2 flex items-center justify-between gap-3">
              <h3 className="font-semibold text-white">{project.title}</h3>
              <span
                className={`rounded border px-2 py-0.5 font-mono text-xs ${
                  tagColor[project.color]
                }`}
              >
                {project.tag}
              </span>
            </div>
            <p className="mb-4 text-sm text-mist/90">{project.desc}</p>
            <p className="font-mono text-xs text-peach">
              {project.stack.join(" · ")}
            </p>
          </a>
        ))}
      </div>
    </Section>
  );
}