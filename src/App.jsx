import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import { PROFILE } from "./data";

export default function App() {
  return (
    <div>
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer className="border-t border-line py-10 text-center text-xs text-mist/50">
        © {new Date().getFullYear()} {PROFILE.name}
      </footer>
    </div>
  );
}