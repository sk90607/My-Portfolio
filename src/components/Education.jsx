import education from "../data/education";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Education() {
  return (
    <section id="education" className="section" aria-labelledby="education-title">
      <SectionHeading id="education-title" eyebrow="Where I studied" title="Education" />

      <div className="education__grid">
        {education.map((item, index) => (
          <Reveal key={item.degree} delay={index * 100} className="card">
            <p className="projects__meta">{item.period}</p>
            <h3 className="card__title">{item.degree}</h3>
            <p>{item.school}</p>
            <p className="education__score">{item.score}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
