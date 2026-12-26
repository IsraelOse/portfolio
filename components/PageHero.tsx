/** The tinted panel that opens the Resume, Projects and Contact pages. */
export function PageHero({ eyebrow, title, text, children }: { eyebrow?: string; title: React.ReactNode; text: string; children?: React.ReactNode }) {
  return (
    <section className="hero page-hero">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1>{title}</h1>
      <p className="lede">{text}</p>
      {children}
    </section>
  );
}
