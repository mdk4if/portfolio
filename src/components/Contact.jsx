import { useState } from "react";
import Section from "./Section";
import { PROFILE } from "../data";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const handle = "github.com/mdk4if";

  async function copyHandle() {
    try {
      await navigator.clipboard.writeText(handle);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      window.open(PROFILE.github, "_blank", "noopener,noreferrer");
    }
  }

  return (
    <Section id="contact" title="Contact">
      <p className="mb-5">
        Open to React developer opportunities. Find me on GitHub.
      </p>
      <button
        type="button"
        onClick={copyHandle}
        className="rounded-lg border border-line px-5 py-2 font-mono transition hover:border-rose hover:text-rose"
      >
        {copied ? "copied ✓" : handle}
      </button>
    </Section>
  );
}