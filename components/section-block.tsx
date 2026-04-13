type SectionBlockProps = {
  id: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
};

export function SectionBlock({
  id,
  title,
  description,
  children,
}: SectionBlockProps) {
  return (
    <section id={id} className="section">
      <div className="section-heading">
        <h2>{title}</h2>
        {description ? <p className="section-description">{description}</p> : null}
      </div>
      {children}
    </section>
  );
}
