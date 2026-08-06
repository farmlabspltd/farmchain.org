"use client";

import Link from "next/link";

const menu = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Ecosystem", href: "/ecosystem" },
  { name: "Developers", href: "/developers" },
  { name: "Validators", href: "/validators" },
  { name: "Docs", href: "/docs" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

export default function Navigation() {
  return (
    <nav>
      <ul className="d-flex align-items-center gap-4 list-unstyled mb-0">
        {menu.map((item) => (
          <li key={item.href}>
            <Link href={item.href}>{item.name}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}