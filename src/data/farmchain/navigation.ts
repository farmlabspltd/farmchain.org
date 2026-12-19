export interface NavItem {
  label: string;
  href?: string;
  children?: {
    label: string;
    href: string;
    description?: string;
  }[];
}

const navigation: NavItem[] = [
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
        href: "/network",
        description: "View network information",
      },
      {
        label: "Explorer",
        href: "https://fmcscan.com",
        description: "Explore blocks and transactions",
      },
      {
        label: "RPC",
        href: "/developers#rpc",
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
        href: "/ecosystem#agriculture",
        description: "Agriculture applications",
      },
      {
        label: "Supply Chain",
        href: "/ecosystem#supply-chain",
        description: "Transparent supply-chain infrastructure",
      },
      {
        label: "RWA",
        href: "/ecosystem#rwa",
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
        href: "https://docs.farmchain.org",
        description: "Technical documentation",
      },
      {
        label: "RPC & APIs",
        href: "/developers#rpc",
        description: "Network connection resources",
      },
      {
        label: "GitHub",
        href: "https://github.com/farmlabspltd/farmchain.org",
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
        href: "/validators#become-a-validator",
        description: "Learn how to operate a validator",
      },
      {
        label: "Validator Requirements",
        href: "/validators#requirements",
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
        href: "/roadmap",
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