type Props = {
  children: React.ReactNode;
};

export default function Card({
  children,
}: Props) {
  return (
    <div className="card h-100 p-4">

      {children}

    </div>
  );
}