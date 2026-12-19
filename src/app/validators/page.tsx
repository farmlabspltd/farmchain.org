import PageHero from "@/components/shared/PageHero";

const responsibilities = [{ title: "Block Validation", description: "Participate in the network consensus process and validate blockchain transactions according to protocol rules." }, { title: "Network Availability", description: "Maintain reliable infrastructure and connectivity to support continuous validator operation." }, { title: "Protocol Compliance", description: "Follow Farm Chain protocol requirements, configuration standards and network governance procedures." }, { title: "Network Security", description: "Protect validator infrastructure, signing credentials and operational systems using appropriate security practices." }];

export default function ValidatorsPage() {
  return (
    <>
      <PageHero title="Farm Chain Validators" subtitle="Participate in Network Consensus and Support Blockchain Infrastructure" />
      <section className="py-5"><div className="container">
        <h2>Validator Network Overview</h2>
        <p>Farm Chain uses IBFT consensus. Validators participate in the network consensus process, helping validate transactions and maintain blockchain operation. Validator participation is subject to the network protocol and its applicable configuration.</p>
        <div className="row g-4 mt-3">{responsibilities.map((item) => <div className="col-md-6" key={item.title}><div className="p-4 h-100 border rounded"><h3>{item.title}</h3><p className="mb-0">{item.description}</p></div></div>)}</div>
        <div id="requirements" className="mt-5"><h2>Validator Requirements</h2><p>Validator operators should review the official protocol documentation and confirm the current network configuration before deploying a validator.</p><ul><li>Compatible server infrastructure and supported operating environment.</li><li>Stable network connectivity and appropriate bandwidth.</li><li>Secure storage and protection of validator signing credentials.</li><li>Monitoring, maintenance, backup and incident-response procedures.</li><li>Compliance with the current Farm Chain validator configuration and protocol rules.</li></ul><p>Specific hardware specifications, admission criteria and any financial requirements must be confirmed through official network documentation.</p></div>
        <div id="become-a-validator" className="mt-5"><h2>Become a Validator</h2><p>Organizations and infrastructure operators interested in participating should first review the Farm Chain technical documentation, understand the IBFT validator model and confirm the current participation process.</p><ol><li>Review the Farm Chain network and validator documentation.</li><li>Assess infrastructure and operational readiness.</li><li>Confirm validator eligibility and network admission procedures.</li><li>Configure and secure the validator environment according to protocol instructions.</li><li>Monitor validator performance and maintain ongoing operations.</li></ol><a href="https://docs.farmchain.org" target="_blank" rel="noopener noreferrer" className="btn btn-primary">Read Official Documentation</a></div>
        <div id="staking-rewards" className="mt-5"><h2>Staking and Rewards</h2><p>Any staking mechanism, validator incentive, reward allocation or participation requirement is governed by the applicable Farm Chain protocol and official network configuration. Consult the official documentation for verified details.</p></div>
        <div id="network-security" className="mt-5"><h2>Network Security</h2><p>Validator security depends on correct protocol configuration, secure key management, reliable infrastructure, software maintenance and continuous monitoring. Operators should follow security recommendations in the official documentation.</p></div>
      </div></section>
    </>
  );
}
