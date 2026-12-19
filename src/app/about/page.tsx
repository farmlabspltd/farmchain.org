import PageHero from "@/components/shared/PageHero";

const features = [{ title: "EVM Compatibility", description: "A familiar development environment for building and deploying Ethereum-compatible smart contracts and decentralized applications." }, { title: "IBFT Consensus", description: "A Byzantine Fault Tolerant consensus mechanism supporting transaction validation and network operation." }, { title: "Agriculture Focus", description: "Infrastructure designed to support agricultural applications, supply-chain transparency and real-world asset use cases." }, { title: "Developer Infrastructure", description: "Network RPC access, blockchain exploration and technical documentation for application developers." }];

export default function AboutPage() {
  return (
    <>
      <PageHero title="About Farm Chain" subtitle="Enterprise Blockchain Infrastructure for Agriculture and Real-World Applications" />
      <section className="py-5"><div className="container">
        <div className="row g-5"><div className="col-lg-8"><h2>Our Vision</h2><p>Farm Chain aims to provide blockchain infrastructure that connects agriculture, enterprises, developers and decentralized applications through transparent and programmable digital systems.</p><p>Our vision is to support practical blockchain adoption by providing an EVM-compatible network on which developers and organizations can build applications for real-world use cases.</p><h2 className="mt-5">Our Mission</h2><p>Our mission is to develop accessible blockchain infrastructure for agricultural innovation, supply-chain traceability, enterprise applications and real-world asset ecosystems.</p></div><div className="col-lg-4"><div className="p-4 h-100 border rounded"><h3>Farm Chain at a Glance</h3><p className="mb-2"><strong>Native Token:</strong> FMC</p><p className="mb-2"><strong>Chain ID:</strong> 165</p><p className="mb-2"><strong>Consensus:</strong> IBFT</p><p className="mb-2"><strong>Block Time:</strong> 10 seconds</p><p className="mb-0"><strong>Mainnet:</strong> Live</p></div></div></div>
        <h2 className="mt-5">Network Capabilities</h2><div className="row g-4 mt-2">{features.map((item) => <div className="col-md-6" key={item.title}><div className="p-4 h-100 border rounded"><h3>{item.title}</h3><p className="mb-0">{item.description}</p></div></div>)}</div>
        <h2 className="mt-5">Building a Practical Blockchain Ecosystem</h2><p>Farm Chain focuses on enabling developers and organizations to explore applications across agriculture, supply chains, decentralized finance, enterprise systems, sustainability and tokenized real-world assets. These are ecosystem focus areas and development opportunities, not a representation that every application is already deployed.</p>
        <p>Explore the <a href="/network">network specifications</a>, discover the <a href="/ecosystem">ecosystem focus areas</a> or visit the <a href="https://docs.farmchain.org" target="_blank" rel="noopener noreferrer">official documentation</a>.</p>
      </div></section>
    </>
  );
}
