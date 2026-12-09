import Link from "next/link";
import { projects, readingTime, storyOrder, storyTitles, type Block, type Project } from "@/content/projects";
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
  // Chapters in the fixed order; Overview always opens with the summary. Empty chapters are skipped. No numbering.
  const sections = storyOrder
    .map((key) => {
      const b: Block = p.story[key] ?? {};
      const block = key === "overview" ? { ...b, body: [p.summary, ...(b.body ?? [])] } : b;
      const filled = block.lead || block.question || block.body?.length || block.points?.length || block.images?.length || block.video;
      return filled ? { id: key, title: storyTitles[key], block } : null;
    })
    .filter((s) => s !== null);
  // Chapter images follow the project's screens (home-page frames), not the poster or slide in a cover frame.
  const contain = p.media.some((f) => f.kind === "contain");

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
              {sections.map(({ id, title, block: b }) => (
                <section key={id} id={id} className="case-section" aria-labelledby={`h-${id}`}>
                  <Reveal>
                    <h2 id={`h-${id}`}>{title}</h2>
                    {b.lead && <p className="case-lead">{b.lead}</p>}
                    {b.body && b.body.length > 0 && <div className="prose">{b.body.map((t, k) => <p key={k}>{t}</p>)}</div>}
                    {b.question && <blockquote className="case-question"><p>{b.question}</p></blockquote>}
                    {b.points && b.points.length > 0 && (
                      <ul className="case-points">
                        {b.points.map((pt) => <li key={pt.title}><b>{pt.title}</b> {pt.text}</li>)}
                      </ul>
                    )}
                  </Reveal>
                  {b.video && (
                    <Reveal className="fig fig-video">
                      {/* Privacy-enhanced mode: no YouTube cookies until the visitor presses play. */}
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${b.video.youtube}?rel=0`}
                        title={b.video.title}
                        loading="lazy"
                        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                      />
                    </Reveal>
                  )}
                  {b.images && b.images.length > 0 && <Figures images={b.images} contain={contain} />}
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
                    {k === 0 && <span className="num">Next</span>}
                    <div><b>{o.title}</b><span>{o.tagline}</span></div>
                  </Link>
                </Reveal>
              ))}
            </ol>
          </section>
        </div>
      </main>
      <Footer compact />
    </>
  );
}
