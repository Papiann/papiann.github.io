import Link from "next/link";
import { projects, readingTime, type Project } from "@/content/projects";
import { Frame } from "../Frame";
import { Icon } from "../Icons";
import { Reveal } from "../Reveal";
import { Footer } from "../Footer";
import { Figures } from "./Figures";
import { Toc } from "./Toc";

/** Case-study page: hero, cover, sticky table of contents + sections, then the rest of the work. */
export function CaseStudy({ project: p }: { project: Project }) {
  const i = projects.indexOf(p);
  // "More work" starts with the next project and wraps around.
  const others = [...projects.slice(i + 1), ...projects.slice(0, i)];
  const sections = [{ id: "overview", title: "Overview", body: [p.summary], images: undefined }, ...p.sections];
  const contain = p.cover.kind === "contain";

  return (
    <>
      <main id="main" className="case">
        <div className="wrap">
          <header className="case-hero">
            <Reveal>
              <p className="eyebrow">{p.client} · {p.year}</p>
              <h1>{p.title}</h1>
              <p className="sub">{p.tagline}</p>
              <p className="read"><Icon name="clock" />{readingTime(p)} min read</p>
            </Reveal>
            <Reveal delay={0.1}>
              <dl className="facts">
                <dt>Year</dt><dd>{p.year}</dd>
                <dt>Role</dt><dd>{p.role}</dd>
                {p.stack && <><dt>Stack</dt><dd>{p.stack}</dd></>}
                <dt>Scope</dt><dd>{p.scope.join(", ")}</dd>
              </dl>
              <div className="tags">{p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
            </Reveal>
          </header>

          <Reveal className="case-cover" delay={0.15}>
            <Frame frame={p.cover} eager />
          </Reveal>

          <div className="case-body">
            <Toc items={sections.map(({ id, title }) => ({ id, title }))} />
            <article>
              {sections.map((s) => (
                <section key={s.id} id={s.id} className="case-section" aria-labelledby={`h-${s.id}`}>
                  <Reveal>
                    <h2 id={`h-${s.id}`}>{s.title}</h2>
                    {s.body.length > 0 && <div className="prose">{s.body.map((b, k) => <p key={k}>{b}</p>)}</div>}
                  </Reveal>
                  {s.images && s.images.length > 0 && <Figures images={s.images} contain={contain} />}
                </section>
              ))}
            </article>
          </div>

          <section className="more" aria-labelledby="more-title">
            <h2 id="more-title">More work</h2>
            <ol className="more-list">
              {others.map((o, k) => (
                <Reveal as="li" key={o.slug} delay={k * 0.05}>
                  <Link className="more-card" href={`/${o.slug}/`}>
                    <Frame frame={o.media[0]} />
                    <span className="num">{k === 0 ? "Next" : String(k + 1).padStart(2, "0")}</span>
                    <div><b>{o.title}</b><span>{o.tagline}</span></div>
                  </Link>
                </Reveal>
              ))}
            </ol>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
