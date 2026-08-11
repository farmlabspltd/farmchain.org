import Link from "next/link";

export default function V2Hero() {
  return (
    <section className="fc-v2-hero">
      <div className="fc-v2-hero-grid" />

      <div className="container">
        <div className="fc-v2-hero-content">

          {/* Eyebrow */}
          <div className="fc-v2-eyebrow">
            <span className="fc-v2-status-dot" />
            FARM CHAIN MAINNET
            <span className="fc-v2-live">ONLINE</span>
          </div>

          {/* Heading */}
          <h1>
            The Blockchain for the
            <span> Global Agriculture Economy</span>
          </h1>

          {/* Description */}
          <p className="fc-v2-hero-description">
            Build, connect and scale agriculture,
            supply-chain, real-world asset and
            enterprise Web3 applications on Farm Chain.
          </p>

          {/* Buttons */}
          <div className="fc-v2-hero-actions">

            <Link
              href="/developers"
              className="fc-v2-primary-button"
            >
              Start Building
              <span>↗</span>
            </Link>

            <Link
              href="/"
              className="fc-v2-secondary-button"
            >
              Explore Network
              <span>↗</span>
            </Link>

          </div>

          {/* Network */}
          <div className="fc-v2-network-card">

            <div className="fc-v2-network-header">
              <div>
                <span className="fc-v2-network-label">
                  NETWORK
                </span>

                <strong>
                  Farm Chain Mainnet
                </strong>
              </div>

              <div className="fc-v2-online">
                <span />
                Operational
              </div>
            </div>

            <div className="fc-v2-network-stats">

              <NetworkStat
                label="Chain ID"
                value="165"
              />

              <NetworkStat
                label="Native Token"
                value="FMC"
              />

              <NetworkStat
                label="Block Time"
                value="10 sec"
              />

              <NetworkStat
                label="Consensus"
                value="IBFT"
              />

            </div>

          </div>

        </div>
      </div>

      {/* Decorative glow */}
      <div className="fc-v2-hero-glow fc-v2-glow-one" />
      <div className="fc-v2-hero-glow fc-v2-glow-two" />

    </section>
  );
}

function NetworkStat({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="fc-v2-network-stat">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}