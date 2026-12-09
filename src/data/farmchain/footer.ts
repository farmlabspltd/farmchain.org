
import type { Route } from "next";

export interface FooterColumn {
  title: string;
  links: {
    label: string;
    href: Route | `https://${string}`;
    external?: boolean;
  }[];
}

export const footerColumns: FooterColumn[] = [
  {
    title: "Network",
    links: [
      { label: "Overview", href: "/" },
      { label: "Network Stats", href: "/validators" },
      {
        label: "Explorer",
        href: "https://fmcscan.com",
        external: true,
      },
      {
        label: "RPC Endpoint",
        href: "https://rpc.fmcscan.com",
        external: true,
      },
      { label: "Token (FMC)", href: "/ecosystem" },
      { label: "Chain ID 165", href: "/developers" },
    ],
  },
  {
    title: "Ecosystem",
    links: [
      { label: "Overview", href: "/ecosystem" },
      { label: "Agriculture", href: "/ecosystem" },
      { label: "Supply Chain", href: "/ecosystem" },
      { label: "Real-World Assets", href: "/ecosystem" },
      { label: "DeFi", href: "/ecosystem" },
      { label: "Enterprise", href: "/ecosystem" },
      { label: "Sustainability", href: "/ecosystem" },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "Developer Hub", href: "/developers" },
      { label: "Documentation", href: "/docs" },
      { label: "RPC & APIs", href: "/developers" },
      { label: "SDK & Tools", href: "/developers" },
      { label: "Smart Contracts", href: "/developers" },
      { label: "Testnet", href: "/developers" },
      { label: "Faucet", href: "/developers" },
      {
        label: "GitHub",
        href: "https://github.com/farmlabspltd/farmchain.org",
        external: true,
      },
    ],
  },
  {
    title: "Validators",
    links: [
      { label: "Validator Overview", href: "/validators" },
      { label: "Become a Validator", href: "/validators" },
      { label: "Requirements", href: "/validators" },
      { label: "Staking", href: "/validators" },
      { label: "Rewards", href: "/validators" },
      { label: "Network Security", href: "/validators" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "News & Updates", href: "/blog" },
      { label: "Roadmap", href: "/about" },
      { label: "Whitepaper", href: "/docs" },
      { label: "FAQ", href: "/docs" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
];
