// Shared heading used by every section so they all look consistent.
export default function SectionHeading({ id, eyebrow, title }) {
  return (
    <div className="section-heading">
      <p className="section-heading__eyebrow">{eyebrow}</p>
      <h2 id={id} className="section-heading__title">
        {title}
      </h2>
    </div>
  );
}
