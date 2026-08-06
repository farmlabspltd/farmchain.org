"use client";

interface Props {
  title: string;
  value: string;
}

export default function FloatingCard({
  title,
  value,
}: Props) {
  return (
    <div className="glass p-4">

      <small>{title}</small>

      <h3>{value}</h3>

    </div>
  );
}