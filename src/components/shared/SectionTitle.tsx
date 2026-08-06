type Props = {
  title: string;
  subtitle?: string;
};

export default function SectionTitle({
  title,
  subtitle,
}: Props) {
  return (
    <div className="text-center mb-5">

      <h2>{title}</h2>

      {subtitle && (
        <p>{subtitle}</p>
      )}

    </div>
  );
}