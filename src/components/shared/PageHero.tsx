type Props = {
  title: string;
  subtitle?: string;
};

export default function PageHero({
  title,
  subtitle,
}: Props) {
  return (
    <section className="py-5 text-center bg-dark text-white">
      <div className="container">

        <h1 className="display-4 fw-bold">
          {title}
        </h1>

        {subtitle && (
          <p className="lead mt-3">
            {subtitle}
          </p>
        )}

      </div>
    </section>
  );
}