export interface NavItem {
  title: string;
  href: string;
}

const navigation: NavItem[] = [
  { title: "Home", href: "/" },
  { title: "About", href: "/about" },
  { title: "Ecosystem", href: "/ecosystem" },
  { title: "Developers", href: "/developers" },
  { title: "Validators", href: "/validators" },
  { title: "Docs", href: "/docs" },
  { title: "Blog", href: "/blog" },
  { title: "Contact", href: "/contact" },
];

export default navigation;