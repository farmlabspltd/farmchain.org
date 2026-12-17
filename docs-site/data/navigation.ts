export interface DocsItem {
  title: string;
  href: string;
}
export interface DocsGroup {
  title: string;
  items: DocsItem[];
}
export const docsNavigation: DocsGroup[] = [
  { title: "GETTING STARTED", items: [{ title: "Introduction", href: "/introduction" }, { title: "Quickstart", href: "/quickstart" }, { title: "Connect to Farm Chain", href: "/network/connect" }] },
  { title: "NETWORK", items: [{ title: "Network Overview", href: "/network/overview" }, { title: "Mainnet Parameters", href: "/network/parameters" }, { title: "RPC Endpoints", href: "/network/rpc" }, { title: "Chain Information", href: "/network/chain-information" }] },
  { title: "ARCHITECTURE", items: [{ title: "Architecture Overview", href: "/architecture" }, { title: "EVM Compatibility", href: "/architecture/evm" }, { title: "Polygon Edge", href: "/architecture/polygon-edge" }, { title: "IBFT Consensus", href: "/architecture/consensus" }] },
  { title: "NODE OPERATORS", items: [{ title: "Node Requirements", href: "/nodes/requirements" }, { title: "Installation", href: "/nodes/installation" }, { title: "Configuration", href: "/nodes/configuration" }, { title: "Maintenance", href: "/nodes/maintenance" }] },
  { title: "VALIDATORS", items: [{ title: "Validator Overview", href: "/validators" }, { title: "Validator Operations", href: "/validators/operations" }] },
  { title: "DEVELOPERS", items: [{ title: "Developer Overview", href: "/developers" }, { title: "Smart Contracts", href: "/developers/contracts" }, { title: "Hardhat", href: "/developers/hardhat" }, { title: "Remix", href: "/developers/remix" }] },
  { title: "API REFERENCE", items: [{ title: "JSON-RPC Overview", href: "/api" }, { title: "Ethereum RPC Methods", href: "/api/ethereum" }, { title: "Web3 Integration", href: "/api/web3" }] },
  { title: "ECOSYSTEM", items: [{ title: "FarmSwap", href: "/ecosystem/farmswap" }, { title: "FMCScan", href: "/ecosystem/fmcscan" }, { title: "Farm Wallet", href: "/ecosystem/farmwallet" }] },
];
