import Link from "next/link";
import { projects } from "@/content/projects";
import { Icon } from "./Icons";
import { Reveal } from "./Reveal";

/** After the featured projects: the rest by name, and a link to every case study. */
export function WorkMore() {
  const rest = projects.filter((p) => !p.featured);
  return (
    <section className="work-more" aria-labelledby="work-more-title">
      <div className="wrap">
      <Reveal className="work-more-inner">
        <div>
          <h2 id="work-more-title">More work</h2>
          {rest.length > 0 && (
            <p className="muted">
              {rest.map((p) => p.title).join(", ")} and every other case study, in one place.
            </p>
          )}
        </div>
        <Link className="btn btn-plain" href="/work/">
          View all projects <Icon name="arrowUpRight" />
        </Link>
      </Reveal>
      </div>
    </section>
  );
}
