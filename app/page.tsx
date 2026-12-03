import { projects } from "@/content/projects";
import { Clock } from "@/components/Clock";
import { Icon } from "@/components/Icons";
import { Mosaic } from "@/components/Mosaic";
import { Reveal } from "@/components/Reveal";
import { SectionPager } from "@/components/SectionPager";
import { WorkSection } from "@/components/WorkSection";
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
                <h1 id="hero-title">I’m <strong>Rafi Favian</strong>, a product designer who turns complex problems into clear, considered interfaces</h1>
                <p className="lede">Currently designing native iOS apps at <span className="chip-inline">Apple Developer Academy</span></p>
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

        {projects.map((p, i) => <WorkSection key={p.slug} project={p} index={i} />)}

        <Play />
        <About />
      </main>
      <Footer />
    </>
  );
}
