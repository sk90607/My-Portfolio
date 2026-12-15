import profile from "../data/profile";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  const { email, phone, links, resumeUrl } = profile;

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <SectionHeading id="contact-title" eyebrow="Get in touch" title="Contact" />

      <Reveal className="card contact__card">
        <p className="contact__lead">
          I am open to new opportunities. If you have a project or a role in mind,
          I would love to hear from you.
        </p>

        <ul className="contact__list">
          <li>
            <span>Email</span>
            <a href={`mailto:${email}`}>{email}</a>
          </li>
          <li>
            <span>Phone</span>
            <a href={`tel:${phone}`}>{phone}</a>
          </li>
          <li>
            <span>LinkedIn</span>
            <a href={links.linkedin} target="_blank" rel="noreferrer">
              shubhamkumar28
            </a>
          </li>
          <li>
            <span>GitHub</span>
            {links.github.startsWith("[") ? (
              <span className="placeholder">{links.github}</span>
            ) : (
              <a href={links.github} target="_blank" rel="noreferrer">
                {links.github}
              </a>
            )}
          </li>
        </ul>

        <div className="contact__actions">
          <a href={`mailto:${email}`} className="btn btn--primary">
            Email Me
          </a>
          <a href={resumeUrl} download className="btn btn--ghost">
            Download Resume
          </a>
        </div>
      </Reveal>
    </section>
  );
}
