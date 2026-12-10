import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/content/projects";
import { Frame } from "@/components/Frame";
import { Reveal } from "@/components/Reveal";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "All work",
  description: "Every case study by Rafi Favian, product designer in Jakarta.",
};

/** Every case study, including the ones that aren't featured on the home page. */
export default function WorkPage() {
  return (
    <>
      <main id="main" className="case all-work">
        <div className="wrap">
          <header className="case-hero all-work-hero">
            <Reveal>
              <p className="eyebrow">{projects.length} case studies</p>
              <h1>All work</h1>
              <p className="sub">Product design across iOS, iPadOS and the web, from research to shipped interfaces.</p>
            </Reveal>
          </header>
          <ol className="more-list all-work-list">
            {projects.map((p, k) => (
              <Reveal as="li" key={p.slug} delay={(k % 3) * 0.05}>
                <Link className="more-card" href={`/${p.slug}/`}>
                  <Frame frame={p.media[0]} />
                  <span className="num">{p.client} · {p.year}</span>
                  <div><b>{p.title}</b><span>{p.tagline}</span></div>
                </Link>
              </Reveal>
            ))}
          </ol>
        </div>
      </main>
      <Footer compact />
    </>
  );
}
