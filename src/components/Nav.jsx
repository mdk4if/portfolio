import { PROFILE } from "../data";

const links = ["about", "skills", "projects", "contact"];

export default function Nav() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-base/80 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
        <a className="font-mono text-lav" href="#top">
          ~/{PROFILE.name.toLowerCase()}
        </a>
        <ul className="flex gap-3 text-xs sm:gap-5 sm:text-sm">
          {links.map((link) => (
            <li key={link}>
              <a
                className="capitalize transition hover:text-mint"
                href={`#${link}`}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}