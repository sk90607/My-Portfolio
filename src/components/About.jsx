import profile from "../data/profile";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <SectionHeading id="about-title" eyebrow="Who I am" title="About me" />

      <div className="about__grid">
        <Reveal className="about__text">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Reveal>

        <ul className="about__stats">
          {profile.highlights.map((item, index) => (
            <li key={item.label}>
              <Reveal delay={index * 80} className="card about__stat">
                <span className="about__value">{item.value}</span>
                <span className="about__label">{item.label}</span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
