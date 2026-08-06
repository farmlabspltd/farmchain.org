"use client";

import Link from "next/link";
import menu from "@/data/navigation";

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