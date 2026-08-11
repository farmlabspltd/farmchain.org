import type { Route } from "next";

export interface V2NavItem {
  label: string;
  href?: Route;
  children?: {
    label: string;
    href: Route;
    description?: string;
  }[];
}

const navigation: V2NavItem[] = [
  {
    label: "Network",
    children: [
      {
        label: "Farm Chain",
        href: "/",
        description: "Explore the Farm Chain network",
      },
      {
        label: "Network Stats",
        href: "/",
        description: "View network information",
      },
      {
        label: "Explorer",
        href: "/",
        description: "Explore blocks and transactions",
      },
      {
        label: "RPC",
        href: "/developers",
        description: "Connect applications to Farm Chain",
      },
    ],
  },

  {
    label: "Ecosystem",
    children: [
      {
        label: "Ecosystem Overview",
        href: "/ecosystem",
        description: "Explore the Farm Chain ecosystem",
      },
      {
        label: "Agriculture",
        href: "/ecosystem",
        description: "Agriculture applications",
      },
      {
        label: "Supply Chain",
        href: "/ecosystem",
        description: "Transparent supply-chain infrastructure",
      },
      {
        label: "RWA",
        href: "/ecosystem",
        description: "Real-world asset infrastructure",
      },
    ],
  },

  {
    label: "Developers",
    children: [
      {
        label: "Developer Hub",
        href: "/developers",
        description: "Start building on Farm Chain",
      },
      {
        label: "Documentation",
        href: "/docs",
        description: "Technical documentation",
      },
      {
        label: "RPC & APIs",
        href: "/developers",
        description: "Network connection resources",
      },
      {
        label: "GitHub",
        href: "https://github.com/farmlabspltd/farmchain.org" as Route,
        description: "Farm Chain source repository",
      },
    ],
  },

  {
    label: "Validators",
    children: [
      {
        label: "Validator Network",
        href: "/validators",
        description: "Explore validator infrastructure",
      },
      {
        label: "Become a Validator",
        href: "/validators",
        description: "Learn how to operate a validator",
      },
      {
        label: "Validator Requirements",
        href: "/validators",
        description: "Hardware and network requirements",
      },
    ],
  },

  {
    label: "Resources",
    children: [
      {
        label: "Blog",
        href: "/blog",
        description: "Farm Chain news and updates",
      },
      {
        label: "Roadmap",
        href: "/about",
        description: "Farm Chain development roadmap",
      },
      {
        label: "About Farm Chain",
        href: "/about",
        description: "Learn about Farm Chain",
      },
      {
        label: "Contact",
        href: "/contact",
        description: "Contact the Farm Chain team",
      },
    ],
  },
];

export default navigation;