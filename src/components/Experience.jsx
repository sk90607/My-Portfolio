import experience, { achievements } from "../data/experience";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <SectionHeading id="experience-title" eyebrow="Where I worked" title="Experience" />

      <div className="timeline">
        {experience.map((job) => (
          <Reveal key={job.role + job.period} className="card timeline__item">
            <div className="timeline__header">
              <h3 className="card__title">{job.role}</h3>
              <span className="timeline__period">{job.period}</span>
            </div>
            <p className="timeline__company">{job.company}</p>
            <ul className="timeline__points">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </Reveal>
        ))}

        <Reveal className="card">
          <h3 className="card__title">Achievements</h3>
          <ul className="timeline__points">
            {achievements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
