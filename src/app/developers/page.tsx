import PageHero from "@/components/shared/PageHero";

export default function DevelopersPage() {
  return (
    <>
      <PageHero title="Farm Chain Developer Hub" subtitle="Build, deploy and integrate EVM-compatible applications on Farm Chain." />
      <section className="py-5"><div className="container">
        <h2>Build on Farm Chain</h2><p>Farm Chain provides an EVM-compatible environment for developers building smart contracts, decentralized applications and enterprise blockchain solutions.</p>
        <div className="row g-4 mt-3"><div className="col-md-4"><div className="p-4 h-100 border rounded"><h3>Chain ID</h3><p className="mb-0">165</p></div></div><div className="col-md-4"><div className="p-4 h-100 border rounded"><h3>Native Token</h3><p className="mb-0">FMC</p></div></div><div className="col-md-4"><div className="p-4 h-100 border rounded"><h3>Consensus</h3><p className="mb-0">IBFT</p></div></div></div>
        <div id="rpc" className="mt-5"><h2>RPC Endpoint and Network Connection</h2><p>Use the following public RPC endpoint to connect compatible development tools and applications to Farm Chain.</p><div className="p-4 border rounded"><p><strong>Network:</strong> Farm Chain Mainnet</p><p><strong>RPC URL:</strong> <code>https://rpc.fmcscan.com</code></p><p><strong>Chain ID:</strong> 165</p><p><strong>Currency Symbol:</strong> FMC</p><p className="mb-0"><strong>Currency Decimals:</strong> 18</p></div><p className="mt-3">Confirm current endpoint availability and supported RPC methods before production integration.</p></div>
        <div className="mt-5"><h2>Smart Contract Development</h2><p>Developers can use compatible Ethereum development frameworks and tools to write, compile, deploy and interact with EVM-compatible smart contracts. Always verify network configuration and contract behaviour before deploying to mainnet.</p></div>
        <div className="row g-4 mt-3"><div className="col-md-4"><div className="p-4 h-100 border rounded"><h3>Documentation</h3><p>Technical guides and network integration resources.</p><a href="https://docs.farmchain.org" target="_blank" rel="noopener noreferrer">Open Documentation ↗</a></div></div><div className="col-md-4"><div className="p-4 h-100 border rounded"><h3>GitHub</h3><p>Explore the Farm Chain website source repository.</p><a href="https://github.com/farmlabspltd/farmchain.org" target="_blank" rel="noopener noreferrer">Visit GitHub ↗</a></div></div><div className="col-md-4"><div className="p-4 h-100 border rounded"><h3>Blockchain Explorer</h3><p>Inspect blocks, transactions and on-chain activity.</p><a href="https://fmcscan.com" target="_blank" rel="noopener noreferrer">Open FMCScan ↗</a></div></div></div>
      </div></section>
    </>
  );
}
