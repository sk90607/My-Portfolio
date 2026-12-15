import profile from "../data/profile";

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero__card">
        <div className="hero__text">
          <p className="hero__role">{profile.title}</p>
          <h1 id="hero-title" className="hero__title">
            Hey! I Am <span>{profile.name}</span>
          </h1>
          <p className="hero__intro">{profile.intro}</p>
          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">
              View Projects
            </a>
            <a href="#contact" className="btn btn--ghost">
              Contact
            </a>
          </div>
        </div>

        <img
          className="hero__photo"
          src={profile.photo}
          alt={profile.photoAlt}
          width="313"
          height="360"
        />
      </div>
    </section>
  );
}
