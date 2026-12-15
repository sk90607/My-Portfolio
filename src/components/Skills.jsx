import skills from "../data/skills";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <SectionHeading id="skills-title" eyebrow="What I use" title="Skills" />

      <div className="skills__grid">
        {skills.map((group, index) => (
          <Reveal key={group.category} delay={index * 100} className="card">
            <h3 className="card__title">{group.category}</h3>
            <ul className="tags">
              {group.items.map((item) => (
                <li key={item} className="tag">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
