type Props = {
  title: string;
  subtitle?: string;
};

export default function PageHero({ title, subtitle }: Props) {
  return (
    <section className="fc-page-hero">
      <div className="fc-page-hero-grid" aria-hidden="true" />
      <div className="fc-page-hero-glow" aria-hidden="true" />
      <div className="container fc-page-hero-content">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </section>
  );
}
