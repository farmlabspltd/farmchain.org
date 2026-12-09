
import type { Route } from "next";

export interface EcosystemItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  href: Route;
  number: string;
}

const ecosystemData: EcosystemItem[] = [
  {
    id: "agriculture",
    title: "Agriculture",
    description:
      "Build decentralized applications that connect farmers, agricultural assets, markets, and financial infrastructure.",
    icon: "AG",
    href: "/ecosystem",
    number: "01",
  },
  {
    id: "supply-chain",
    title: "Supply Chain",
    description:
      "Create transparent and traceable supply-chain systems from farm to consumer.",
    icon: "SC",
    href: "/ecosystem",
    number: "02",
  },
  {
    id: "rwa",
    title: "Real-World Assets",
    description:
      "Bring agricultural and physical assets on-chain through tokenization and programmable ownership.",
    icon: "RWA",
    href: "/ecosystem",
    number: "03",
  },
  {
    id: "defi",
    title: "DeFi",
    description:
      "Build decentralized financial applications around agricultural and real-world assets.",
    icon: "DF",
    href: "/ecosystem",
    number: "04",
  },
  {
    id: "enterprise",
    title: "Enterprise",
    description:
      "Deploy scalable blockchain infrastructure for organizations and enterprise applications.",
    icon: "EN",
    href: "/ecosystem",
    number: "05",
  },
  {
    id: "sustainability",
    title: "Sustainability",
    description:
      "Create transparent systems for carbon assets, environmental data, and sustainable agriculture.",
    icon: "SU",
    href: "/ecosystem",
    number: "06",
  },
];

export default ecosystemData;
