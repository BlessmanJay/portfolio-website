export function SectionHeading({ index, eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <div className="section-eyebrow">
        <span>{index}</span>
        {eyebrow}
      </div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
