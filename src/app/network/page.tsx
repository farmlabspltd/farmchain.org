import PageHero from "@/components/shared/PageHero";

const stats = [{ label: "Network", value: "Farm Chain" }, { label: "Chain ID", value: "165" }, { label: "Native Token", value: "FMC" }, { label: "Token Decimals", value: "18" }, { label: "Consensus", value: "IBFT" }, { label: "Block Time", value: "10 Seconds" }, { label: "Mainnet Status", value: "Live" }];

export default function NetworkPage() {
  return (
    <>
      <PageHero title="Farm Chain Network" subtitle="Explore the network architecture, specifications and live blockchain infrastructure." />
      <section className="py-5"><div className="container">
        <h2>Network Overview</h2>
        <p>Farm Chain is an EVM-compatible blockchain network designed to support agriculture, enterprise applications, decentralized finance and real-world asset use cases.</p>
        <div className="row g-4 mt-3">{stats.map((item) => <div className="col-md-6 col-lg-4" key={item.label}><div className="p-4 h-100 border rounded"><p className="mb-2">{item.label}</p><h3>{item.value}</h3></div></div>)}</div>
        <h2 className="mt-5">Network Infrastructure</h2>
        <p><strong>RPC Endpoint:</strong> <a href="https://rpc.fmcscan.com" target="_blank" rel="noopener noreferrer">https://rpc.fmcscan.com</a></p>
        <p><strong>Blockchain Explorer:</strong> <a href="https://fmcscan.com" target="_blank" rel="noopener noreferrer">FMCScan</a></p>
        <p>Use the official documentation for network connection instructions and developer integration details.</p>
        <p><a href="https://docs.farmchain.org" target="_blank" rel="noopener noreferrer">Farm Chain Documentation ↗</a></p>
      </div></section>
    </>
  );
}
