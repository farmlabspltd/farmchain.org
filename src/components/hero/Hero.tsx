import Link from "next/link";

export default function Hero() {
  return (
    <section className="fc-hero">
      <div className="fc-hero-grid" />

      <div className="container">
        <div className="fc-hero-content">

          {/* Eyebrow */}
          <div className="fc-eyebrow">
            <span className="fc-status-dot" />
            FARM CHAIN MAINNET
            <span className="fc-live">ONLINE</span>
          </div>

          {/* Heading */}
          <h1>
            The Blockchain for the
            <span> Global Agriculture Economy</span>
          </h1>

          {/* Description */}
          <p className="fc-hero-description">
            Build, connect and scale agriculture,
            supply-chain, real-world asset and
            enterprise Web3 applications on Farm Chain.
          </p>

          {/* Buttons */}
          <div className="fc-hero-actions">

            <Link
              href="/developers"
              className="fc-primary-button"
            >
              Start Building
              <span>↗</span>
            </Link>

            <Link
              href="/"
              className="fc-secondary-button"
            >
              Explore Network
              <span>↗</span>
            </Link>

          </div>

          {/* Network */}
          <div className="fc-network-card">

            <div className="fc-network-header">
              <div>
                <span className="fc-network-label">
                  NETWORK
                </span>

                <strong>
                  Farm Chain Mainnet
                </strong>
              </div>

              <div className="fc-online">
                <span />
                Operational
              </div>
            </div>

            <div className="fc-network-stats">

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
      <div className="fc-hero-glow fc-glow-one" />
      <div className="fc-hero-glow fc-glow-two" />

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
    <div className="fc-network-stat">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}