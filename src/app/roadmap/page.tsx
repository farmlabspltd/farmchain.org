import PageHero from "@/components/shared/PageHero";

const milestones = [{ title: "Farm Chain Mainnet", status: "Live", description: "Production blockchain network powered by IBFT consensus." }, { title: "Network Explorer", status: "Available", description: "Blockchain exploration through FMCScan." }, { title: "Developer Infrastructure", status: "Available", description: "RPC connectivity and technical documentation for developers." }, { title: "FarmSwap DEX", status: "In Development", description: "Decentralized exchange development for the Farm Chain ecosystem." }, { title: "FarmWallet", status: "In Development", description: "Wallet application development for the Farm Chain ecosystem." }, { title: "Ecosystem Expansion", status: "Ongoing", description: "Expanding agriculture, supply-chain, enterprise and real-world asset applications." }];

export default function RoadmapPage() {
  return (
    <>
      <PageHero title="Farm Chain Roadmap" subtitle="The development journey of the Farm Chain network and ecosystem." />
      <section className="py-5"><div className="container">
        <h2>Development Milestones</h2>
        <p>Explore the current development priorities and infrastructure milestones of Farm Chain. Project status may change as development progresses.</p>
        <div className="row g-4 mt-3">{milestones.map((item) => <div className="col-md-6" key={item.title}><div className="p-4 h-100 border rounded"><span className="badge bg-success mb-3">{item.status}</span><h3>{item.title}</h3><p className="mb-0">{item.description}</p></div></div>)}</div>
        <p className="mt-5">For official announcements and technical updates, visit the <a href="https://docs.farmchain.org" target="_blank" rel="noopener noreferrer">Farm Chain documentation</a> and <a href="https://github.com/farmlabspltd/farmchain.org" target="_blank" rel="noopener noreferrer">GitHub repository</a>.</p>
      </div></section>
    </>
  );
}
