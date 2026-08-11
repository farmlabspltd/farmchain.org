import Link from "next/link";
import ecosystemData from "@/data/v2/ecosystem";

export default function V2Ecosystem() {
  return (
    <section className="fc-v2-ecosystem">

      {/* Background */}
      <div className="fc-v2-ecosystem-grid" />

      <div className="container">

        {/* Section Heading */}

        <div className="fc-v2-ecosystem-heading">

          <div>
            <span className="fc-v2-section-eyebrow">
              ECOSYSTEM
            </span>

            <h2>
              Infrastructure for the
              <span> Agriculture Economy</span>
            </h2>
          </div>

          <p>
            Farm Chain provides blockchain infrastructure
            for agriculture, supply chains, real-world
            assets, decentralized finance, and enterprise
            applications.
          </p>

        </div>

        {/* Ecosystem Grid */}

        <div className="fc-v2-ecosystem-grid-cards">

          {ecosystemData.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="fc-v2-ecosystem-card"
            >

              {/* Card Top */}

              <div className="fc-v2-ecosystem-card-top">

                <div className="fc-v2-ecosystem-icon">
                  {item.icon}
                </div>

                <span className="fc-v2-ecosystem-number">
                  {item.number}
                </span>

              </div>

              {/* Content */}

              <div className="fc-v2-ecosystem-card-content">

                <h3>
                  {item.title}
                </h3>

                <p>
                  {item.description}
                </p>

              </div>

              {/* Arrow */}

              <div className="fc-v2-ecosystem-arrow">
                ↗
              </div>

            </Link>
          ))}

        </div>

      </div>
    </section>
  );
}