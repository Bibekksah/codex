type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
  id?: string;
};

export function SectionHeading({ index, eyebrow, title, description, className = "", id }: SectionHeadingProps) {
  return (
    <div className={`section-heading ${className}`} data-reveal>
      <div className="section-kicker"><span>{index}</span><span>{eyebrow}</span></div>
      <h2 id={id}>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}
