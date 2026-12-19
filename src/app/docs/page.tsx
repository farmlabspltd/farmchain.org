import PageHero from "@/components/shared/PageHero";

const topics = [{ title: "Network Overview", description: "Understand Farm Chain network architecture, chain configuration and infrastructure." }, { title: "Connect to Mainnet", description: "Find the network connection details, RPC endpoint and chain configuration." }, { title: "Smart Contracts", description: "Explore development concepts for deploying and interacting with EVM-compatible smart contracts." }, { title: "Developer Resources", description: "Access technical guides, integration resources and development references." }, { title: "Validators", description: "Learn about validator responsibilities, consensus and network operations." }, { title: "Ecosystem", description: "Explore the application areas and development opportunities within Farm Chain." }];

export default function DocsPage() {
  return (
    <>
      <PageHero title="Farm Chain Documentation" subtitle="Technical resources and guides for developers, validators and ecosystem participants." />
      <section className="py-5"><div className="container">
        <h2>Official Technical Documentation</h2><p>The Farm Chain documentation portal is the central resource for network information, developer guides, integration instructions and technical references.</p>
        <div className="row g-4 mt-3">{topics.map((item) => <div className="col-md-6 col-lg-4" key={item.title}><div className="p-4 h-100 border rounded"><h3>{item.title}</h3><p className="mb-0">{item.description}</p></div></div>)}</div>
        <div className="p-4 border rounded mt-5"><h2>Visit the Documentation Portal</h2><p>For complete technical guides and the latest documentation, visit the official Farm Chain documentation website.</p><a href="https://docs.farmchain.org" target="_blank" rel="noopener noreferrer" className="btn btn-primary">Open Official Documentation ↗</a></div>
      </div></section>
    </>
  );
}
