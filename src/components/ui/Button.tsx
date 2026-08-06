import Link from "next/link";
import type { Route } from "next";
import { ReactNode } from "react";

interface ButtonProps {
  href: Route | `https://${string}` | `http://${string}`;
  children: ReactNode;
  variant?: string;
  className?: string;
}

export default function Button({
  href,
  children,
  variant = "success",
  className = "",
}: ButtonProps) {
  const isExternal =
    href.startsWith("http://") || href.startsWith("https://");

  if (isExternal) {
    return (
      <a
        href={href}
        className={`btn btn-${variant} ${className}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href as Route} className={`btn btn-${variant} ${className}`}>
      {children}
    </Link>
  );
}