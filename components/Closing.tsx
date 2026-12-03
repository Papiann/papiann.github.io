"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { contact } from "@/content/site";
import { Brand, Icon, type BrandName } from "./Icons";
import { RunnerGame } from "./RunnerGame";
import { useMedia } from "@/lib/useMedia";

const VERBS = ["create", "build", "make", "design"];
const ease = [0.32, 0.72, 0, 1] as const;

const profiles: { name: string; href: string; brand: BrandName }[] = [
  { name: "LinkedIn", href: contact.linkedin, brand: "linkedin" },
  { name: "GitHub", href: contact.github, brand: "github" },
  { name: "Instagram", href: contact.instagram, brand: "instagram" },
];

/**
 * Closing call to action + footer, on every page: "Let's create something great together." with the verb
 * swiping up through create → build → make → design, email with copy, profile links, and the mini game.
 */
export function Closing() {
  return (
    <footer className="closing" aria-labelledby="closing-title">
      <div className="wrap">
        <div className="closing-top">
          <h2 id="closing-title" className="closing-title">
            <span className="sr-only">Let’s create something great together.</span>
            <span aria-hidden="true">
              <span className="closing-line"><b>Let’s <RotatingVerb /></b> something</span>
              <span className="closing-line">great together.</span>
            </span>
          </h2>
          <div className="closing-links">
            <CopyEmail />
            <ul className="profiles">
              {profiles.map((p) => (
                <li key={p.name}>
                  <a href={p.href} target="_blank" rel="noopener">
                    <Brand name={p.brand} />
                    {p.name}
                    <Icon name="arrowUpRight" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <RunnerGame />
        <div className="closing-meta">
          <span>© 2026 Rafi Rasendrya Favian</span>
          <span>Designed and built by hand in Jakarta</span>
        </div>
      </div>
    </footer>
  );
}

/** The verb swipes up: the old word rises out, the new one rises in, and the width eases to fit. */
function RotatingVerb() {
  const reduce = useMedia("(prefers-reduced-motion: reduce)");
  const [i, setI] = useState(0);
  const [widths, setWidths] = useState<number[]>([]);
  const measure = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const read = () => setWidths([...(measure.current?.children ?? [])].map((c) => (c as HTMLElement).offsetWidth));
    read();
    document.fonts?.ready.then(read);
    addEventListener("resize", read);
    return () => removeEventListener("resize", read);
  }, []);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((n) => (n + 1) % VERBS.length), 2400);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <>
      <motion.span
        className="verb"
        animate={widths[i] ? { width: widths[i] } : undefined}
        // Quick, front-loaded width change so the space before "something" settles almost at once.
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span
            key={VERBS[i]}
            className="verb-word"
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.5, ease }}
          >
            {VERBS[i]}
          </motion.span>
        </AnimatePresence>
      </motion.span>
      {/* Hidden copies to measure each verb's width in the current font. */}
      <span ref={measure} className="verb-measure" aria-hidden="true">
        {VERBS.map((v) => <span key={v}>{v}</span>)}
      </span>
    </>
  );
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      location.href = `mailto:${contact.email}`;
    }
  };
  return (
    <div className="email-row">
      <a className="email" href={`mailto:${contact.email}`}>{contact.email}</a>
      <button type="button" className="copy" onClick={copy} aria-label={copied ? "Email copied" : "Copy email address"}>
        <Icon name={copied ? "check" : "copy"} />
      </button>
      <span className="copied" role="status" aria-live="polite">{copied ? "Copied" : ""}</span>
    </div>
  );
}
