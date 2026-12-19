import PageHero from "@/components/shared/PageHero";

const sectors = [{ id: "agriculture", number: "01", title: "Agriculture", description: "Explore blockchain applications connecting farmers, agricultural assets, markets and digital infrastructure. Potential applications include agricultural records, asset tracking and transparent transactions." }, { id: "supply-chain", number: "02", title: "Supply Chain", description: "Develop traceability systems that record the movement of agricultural products and goods across supply chains, helping participants access consistent transaction and provenance records." }, { id: "rwa", number: "03", title: "Real-World Assets", description: "Explore tokenization models for eligible physical and agricultural assets, with programmable ownership records and transparent on-chain transactions, subject to applicable laws." }, { id: "defi", number: "04", title: "Decentralized Finance", description: "Support the development of decentralized financial applications, smart-contract-based services and digital asset infrastructure. Availability depends on individual application development and deployment." }, { id: "enterprise", number: "05", title: "Enterprise", description: "Provide blockchain infrastructure for organizations exploring digital records, automated workflows, asset management and business-to-business applications." }, { id: "sustainability", number: "06", title: "Sustainability", description: "Explore transparent data systems for sustainable agriculture, environmental records, carbon-related assets and responsible resource management." }];

export default function EcosystemPage() {
  return (
    <>
      <PageHero title="Farm Chain Ecosystem" subtitle="Blockchain Applications Across Agriculture, Finance, Enterprise and Real-World Assets" />
      <section className="py-5"><div className="container">
        <h2>Explore the Ecosystem</h2>
        <p>Farm Chain provides EVM-compatible blockchain infrastructure for developers and organizations exploring practical applications across multiple industries. The following areas represent ecosystem focus areas and development opportunities; they do not imply that every application is currently deployed.</p>
        <div className="row g-4 mt-3">{sectors.map((item) => <div className="col-md-6" id={item.id} key={item.id}><div className="p-4 h-100 border rounded"><span className="badge bg-success mb-3">{item.number}</span><h3>{item.title}</h3><p className="mb-0">{item.description}</p></div></div>)}</div>
        <div className="p-4 border rounded mt-5"><h2>Build on Farm Chain</h2><p>Developers can explore the network, access technical resources and build EVM-compatible applications.</p><a href="/developers" className="btn btn-primary me-3">Developer Hub</a><a href="https://docs.farmchain.org" target="_blank" rel="noopener noreferrer" className="btn btn-outline-primary">Documentation</a></div>
      </div></section>
    </>
  );
}
