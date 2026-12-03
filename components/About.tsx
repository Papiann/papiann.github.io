/* eslint-disable @next/next/no-img-element */
import { contact, education, experience, otherProjects, testimonials } from "@/content/site";
import { Icon } from "./Icons";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section className="section about" id="about" data-section aria-labelledby="about-title">
      <div className="wrap">
        <Reveal className="row">
          <h2 id="about-title">Story</h2>
          <div className="story">
            <div>
              <p>I’m a designer who believes the best work lives at the intersection of <mark>clarity and craft</mark>. I care about the layout, the type and the small details most people scroll past, because consistency is what makes a product feel trustworthy.</p>
              <p>I studied Computer Science at Universitas Indonesia, so I design with how things get built in mind. Alongside client and team work, I build things of my own, driven by curiosity and a love for creative problem-solving.</p>
            </div>
            <div className="portrait">
              <img src="/img/portrait.jpg" alt="Rafi Favian smiling, making a peace sign" loading="lazy" width={838} height={1170} />
            </div>
          </div>
        </Reveal>

        <Reveal className="row">
          <h2>Experience</h2>
          <div className="cols">
            {experience.map((e) => (
              <div key={e.org}><b>{e.org}</b><span className="muted">{e.role}</span><p className="when">{e.when}</p></div>
            ))}
          </div>
        </Reveal>

        <Reveal className="row">
          <h2>Also built</h2>
          <div className="cols">
            {otherProjects.map((p) => (
              <div key={p.name}><b>{p.name}</b><span className="muted">{p.role} · {p.stack}</span><p className="what">{p.what}</p></div>
            ))}
          </div>
        </Reveal>

        <Reveal className="row">
          <h2>Education</h2>
          <div className="cols">
            {education.map((e) => (
              <div key={e.org}><b>{e.org}</b><span className="muted">{e.role}</span><p className="when">{e.when}</p></div>
            ))}
          </div>
        </Reveal>

        <Reveal className="row">
          <h2>Kind words</h2>
          <div className="cols">
            {testimonials.map((t) => (
              <div key={t.name}><p>“{t.quote}”</p><p className="when muted">{t.name} · {t.org}</p></div>
            ))}
          </div>
        </Reveal>

        <Reveal className="row">
          <h2>Say hello</h2>
          <div className="links">
            <a className="btn-plain btn" href={`mailto:${contact.email}`}><Icon name="mail" />{contact.email}</a>
            <a className="btn-plain btn" href={contact.phoneHref}><Icon name="phone" />{contact.phone}</a>
            <a className="btn-plain btn" href={contact.linkedin} target="_blank" rel="noopener">LinkedIn <Icon name="arrowUpRight" /></a>
            <a className="btn-plain btn" href={contact.instagram} target="_blank" rel="noopener">Instagram <Icon name="arrowUpRight" /></a>
            <a className="btn-plain btn" href={contact.github} target="_blank" rel="noopener">GitHub <Icon name="arrowUpRight" /></a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
