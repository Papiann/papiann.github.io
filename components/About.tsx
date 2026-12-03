/* eslint-disable @next/next/no-img-element */
import { contact, education, experience, otherProjects, testimonials } from "@/content/site";
import { Icon } from "./Icons";
import { Portrait } from "./Portrait";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section className="section about" id="about" data-section aria-labelledby="about-title">
      <div className="wrap">
        <Reveal className="row">
          <h2 id="about-title">Story</h2>
          <div className="story">
            {/* Condensed from Rafi's LinkedIn About. */}
            <div>
              <p>I’m a product designer who enjoys turning complex problems into <mark>simple, meaningful digital experiences</mark>. With a background in Information Systems from Universitas Indonesia, I’ve worked across UI/UX design, user research and product thinking, always close to the technology. Along the way I’ve learned that good design isn’t only about how something looks: it’s about understanding the problem, asking the right questions, and balancing user needs, business goals and technical possibilities.</p>
              <p>I enjoy the whole process, from understanding users and defining problems to exploring ideas, prototyping, and turning insights into experiences that are clear and useful. Right now I’m at Apple Developer Academy, exploring how design, technology and collaboration come together in products with real-world impact, and I’m looking for product design roles with cross-functional teams and problems worth solving.</p>
            </div>
            <Portrait
              first={{ src: "/img/portrait-academy.jpg", alt: "Rafi at Apple Developer Academy, smiling in front of the lockers" }}
              second={{ src: "/img/portrait-graduation.jpg", alt: "Rafi in his graduation gown on the Universitas Indonesia campus" }}
            />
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
