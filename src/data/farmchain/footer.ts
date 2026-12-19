import type { Route } from 'next';
export interface FooterColumn {
  title: string;
  links: { label: string; href: Route | `https://${string}`; external?: boolean }[];
}
export const footerColumns: FooterColumn[] = [
  { title: "Network", links: [{ label: "Overview", href: "/" }, { label: "Network Stats", href: "/network" }, { label: "Explorer", href: "https://fmcscan.com", external: true }, { label: "RPC Endpoint", href: "https://rpc.fmcscan.com", external: true }, { label: "Chain ID 165", href: "/network" }] },
  { title: "Build", links: [{ label: "Developer Hub", href: "/developers" }, { label: "Documentation", href: "https://docs.farmchain.org", external: true }, { label: "RPC & APIs", href: "/developers#rpc" }, { label: "SDK & Tools", href: "/developers" }, { label: "GitHub", href: "https://github.com/farmlabspltd/farmchain.org", external: true }] },
  { title: "Ecosystem", links: [{ label: "Overview", href: "/ecosystem" }, { label: "Agriculture", href: "/ecosystem#agriculture" }, { label: "Supply Chain", href: "/ecosystem#supply-chain" }, { label: "Real-World Assets", href: "/ecosystem#rwa" }, { label: "DeFi", href: "/ecosystem#defi" }, { label: "Enterprise", href: "/ecosystem#enterprise" }, { label: "Sustainability", href: "/ecosystem#sustainability" }] },
  { title: "Validators", links: [{ label: "Validator Overview", href: "/validators" }, { label: "Become a Validator", href: "/validators#become-a-validator" }, { label: "Requirements", href: "/validators#requirements" }, { label: "Staking & Rewards", href: "/validators#staking-rewards" }, { label: "Network Security", href: "/validators#network-security" }] },
  { title: "Explore", links: [{ label: "Roadmap", href: "/roadmap" }, { label: "News & Updates", href: "/blog" }, { label: "About Farm Chain", href: "/about" }, { label: "Whitepaper", href: "https://docs.farmchain.org", external: true }, { label: "FAQ", href: "https://docs.farmchain.org", external: true }] },
  { title: "Connect", links: [{ label: "Contact Us", href: "/contact" }, { label: "Documentation", href: "https://docs.farmchain.org", external: true }, { label: "GitHub Repository", href: "https://github.com/farmlabspltd/farmchain.org", external: true }] },
];

