import { PROFILE } from "../data";

export default function Hero() {
  return (
    <section
      id="top"
      className="mx-auto max-w-5xl px-5 pb-20 pt-24 sm:pt-28"
    >
      <p className="mb-3 font-mono text-sm text-mint">$ whoami</p>
      <h1 className="text-4xl font-bold text-white sm:text-6xl">
        Hi, I’m <span className="text-lav">{PROFILE.name}</span>.
      </h1>
      <p className="mt-3 text-xl text-peach">{PROFILE.role}</p>
      <p className="mt-5 max-w-xl text-mist/90">{PROFILE.tagline}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href="#projects"
          className="rounded-lg bg-lav px-5 py-2 font-medium text-base transition hover:opacity-90"
        >
          View projects
        </a>
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noreferrer"
          className="rounded-lg border border-line px-5 py-2 transition hover:border-mint hover:text-mint"
        >
          GitHub
        </a>
      </div>
    </section>
  );
}