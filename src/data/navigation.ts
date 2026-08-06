import type { Route } from "next";

export interface NavigationItem {
  name: string;
  href: Route;
}

const menu: NavigationItem[] = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Ecosystem", href: "/ecosystem" },
  { name: "Developers", href: "/developers" },
  { name: "Validators", href: "/validators" },
  { name: "Docs", href: "/docs" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

export default menu;