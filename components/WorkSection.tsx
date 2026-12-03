import Link from "next/link";
import type { Project } from "@/content/projects";
import { Frame } from "./Frame";
import { Icon } from "./Icons";
import { Reveal } from "./Reveal";

/** One project per screen: sticky info on the left, media mosaic on the right. */
export function WorkSection({ project: p, index }: { project: Project; index: number }) {
  const href = `/${p.slug}/`;
  const titleId = `t-${p.slug}`;
  return (
    <section className="section work" id={`work-${index + 1}`} data-section aria-labelledby={titleId}>
      <div className="wrap">
        <Reveal className="info">
          <p className="eyebrow">{p.client} · {p.year}</p>
          <h2 id={titleId}>{p.title}</h2>
          <p className="sub">{p.tagline}</p>
          <p className="desc">{p.summary}</p>
          <dl className="facts">
            <dt>Year</dt><dd>{p.year}</dd>
            <dt>Role</dt><dd>{p.role}</dd>
            <dt>Scope</dt><dd>{p.scope.join(", ")}</dd>
          </dl>
          <div className="actions">
            <Link className="btn-plain btn" href={href}>
              View case study <Icon name="arrowUpRight" />
            </Link>
          </div>
          <div className="tags">{p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
        </Reveal>
        {/* The whole media mosaic opens the case study too; it is a duplicate target, so keep it out of the tab order. */}
        <Link className="media" href={href} tabIndex={-1} aria-hidden="true">
          {p.media.map((f, i) => (
            <Reveal key={i} delay={i * 0.06} className={i === 0 ? "media-wide" : undefined}>
              <Frame frame={f} wide={i === 0} />
            </Reveal>
          ))}
        </Link>
      </div>
    </section>
  );
}
