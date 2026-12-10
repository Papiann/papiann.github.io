import { featuredProjects } from "@/content/projects";
import { Clock } from "@/components/Clock";
import { Icon } from "@/components/Icons";
import { Mosaic } from "@/components/Mosaic";
import { Reveal } from "@/components/Reveal";
import { SectionPager } from "@/components/SectionPager";
import { WorkSection } from "@/components/WorkSection";
import { WorkMore } from "@/components/WorkMore";
import { Play } from "@/components/Play";
import { About } from "@/components/About";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <SectionPager />
      <main id="main">
        <section className="section hero" id="home" data-section aria-labelledby="hero-title">
          <div className="wrap">
            <div className="hero-top">
              <Reveal>
                <h1 id="hero-title">I’m <strong>Rafi Favian</strong>, a product designer who engineers clarity</h1>
                <p className="lede">
                  Currently designing native iOS apps @{" "}
                  <span className="chip-inline">
                    <svg className="chip-logo" viewBox="0 0 814 1000" aria-hidden="true">
                      <path d="M788 341c-6 4-108 62-108 190 0 149 131 201 135 203-1 3-21 72-69 142-43 62-88 124-157 124s-87-40-166-40c-77 0-105 42-168 42s-107-58-158-129C38 790 0 686 0 587 0 427 104 342 207 342c55 0 100 36 135 36 33 0 84-38 147-38 24 0 109 2 165 82zM554 158c26-31 44-74 44-117 0-6 0-12-1-17-42 2-92 28-122 63-24 27-46 70-46 114 0 7 1 13 2 15 3 1 7 1 11 1 38 0 85-25 112-59z" />
                    </svg>
                    Apple Developer Academy
                  </span>
                </p>
              </Reveal>
              <Reveal className="meta" delay={0.15}>
                <span><Icon name="pin" />Jakarta, ID</span>
                <span><Icon name="clock" /><Clock /></span>
                <span><i className="status-dot" aria-hidden="true" />Open to new roles</span>
              </Reveal>
            </div>
            <Mosaic />
          </div>
        </section>

        {featuredProjects.map((p, i) => <WorkSection key={p.slug} project={p} index={i} />)}
        <WorkMore />

        <Play />
        <About />
      </main>
      <Footer />
    </>
  );
}
