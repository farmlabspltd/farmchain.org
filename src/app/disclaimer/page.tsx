import PageHero from "@/components/shared/PageHero";

export default function DisclaimerPage() {
  return (
    <>
      <PageHero title="Disclaimer" subtitle="Important information about Farm Chain, blockchain technology and digital asset risks." />
      <section className="py-5"><div className="container">
        <p><strong>Last updated:</strong> 18 December 2026</p>
        <h2>1. General Information</h2>
        <p>Information published on farmchain.org is provided for general informational and educational purposes. Although reasonable efforts may be made to keep information current, no guarantee is given that all content is complete, accurate or up to date.</p>
        <h2>2. No Financial or Investment Advice</h2>
        <p>Nothing on this website constitutes financial, investment, legal, accounting or tax advice. References to FMC, digital assets, blockchain projects or ecosystem applications are not recommendations or promises of financial returns. Seek independent professional advice before making decisions.</p>
        <h2>3. Blockchain and Digital Asset Risks</h2>
        <p>Blockchain networks and digital assets involve risks, including software vulnerabilities, cyberattacks, validator failures, network interruptions, transaction errors, regulatory changes, liquidity limitations and loss of access to digital assets. Transactions may be irreversible.</p>
        <h2>4. Network Information</h2>
        <p>Network statistics, RPC information, block data, token information, roadmap items and technical specifications may change. Live information may be delayed, incomplete or temporarily unavailable. Always verify important information through appropriate network tools and official announcements.</p>
        <h2>5. No Guarantee of Availability</h2>
        <p>Farm Chain does not guarantee continuous availability, uninterrupted operation, transaction processing or compatibility of any website, network, wallet, application or developer tool.</p>
        <h2>6. Third-Party Websites and Services</h2>
        <p>Links to external websites and services are provided for convenience. Farm Chain does not control or endorse all third-party content, products, services or practices and is not responsible for their availability or policies.</p>
        <h2>7. Forward-Looking Statements</h2>
        <p>Roadmaps, development plans, proposed features, targets and future statements are subject to change and are not guarantees that a particular feature, product or milestone will be delivered.</p>
        <h2>8. Limitation</h2>
        <p>To the extent permitted by applicable law, Farm Labs Private Limited disclaims liability for losses arising from reliance on website information or the use of third-party services and blockchain networks.</p>
        <h2>9. Contact</h2>
        <p>For questions about this disclaimer, please use the contact page on farmchain.org.</p>
      </div></section>
    </>
  );
}
