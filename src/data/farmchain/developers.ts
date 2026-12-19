
import type { Route } from "next";

export interface DeveloperResource {
  id: string;
  title: string;
  description: string;
  icon: string;
  href: Route | `https://${string}`;
  external?: boolean;
}

const developerResources: DeveloperResource[] = [
  {
    id: "documentation",
    title: "Documentation",
    description:
      "Step-by-step guides, network information, APIs and technical documentation.",
    icon: "DOC",
    href: "https://docs.farmchain.org",
    external: true,
  },
  {
    id: "rpc",
    title: "RPC & APIs",
    description:
      "Connect your dApp and applications to the Farm Chain network.",
    icon: "</>",
    href: "/developers",
  },
  {
    id: "sdk",
    title: "SDK & Tools",
    description:
      "Libraries, SDKs and development tools to accelerate blockchain development.",
    icon: "SDK",
    href: "/developers",
  },
  {
    id: "contracts",
    title: "Smart Contracts",
    description:
      "Build, deploy and interact with EVM-compatible smart contracts.",
    icon: "SC",
    href: "/developers",
  },
  {
    id: "testnet",
    title: "Testnet",
    description:
      "Test your decentralized applications before deploying to mainnet.",
    icon: "NET",
    href: "/developers",
  },
  {
    id: "faucet",
    title: "Faucet",
    description:
      "Get development tokens for testing applications on the Farm Chain network.",
    icon: "FMC",
    href: "/developers",
  },
  {
    id: "github",
    title: "GitHub",
    description:
      "Explore Farm Chain source code, development resources and contributions.",
    icon: "GH",
    href: "https://github.com/farmlabspltd/farmchain.org",
    external: true,
  },
  {
    id: "explorer",
    title: "Explorer",
    description:
      "Explore blocks, transactions, accounts and smart contracts.",
    icon: "EXP",
    href: "https://fmcscan.com",
    external: true,
  },
];

export default developerResources;

