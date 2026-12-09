import Link from "next/link";
import ecosystemData from "@/data/farmchain/ecosystem";

export default function Ecosystem() {
  return (
    <section className="fc-ecosystem">

      {/* Background */}
      <div className="fc-ecosystem-grid" />

      <div className="container">

        {/* Section Heading */}

        <div className="fc-ecosystem-heading">

          <div>
            <span className="fc-section-eyebrow">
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

        <div className="fc-ecosystem-grid-cards">

          {ecosystemData.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="fc-ecosystem-card"
            >

              {/* Card Top */}

              <div className="fc-ecosystem-card-top">

                <div className="fc-ecosystem-icon">
                  {item.icon}
                </div>

                <span className="fc-ecosystem-number">
                  {item.number}
                </span>

              </div>

              {/* Content */}

              <div className="fc-ecosystem-card-content">

                <h3>
                  {item.title}
                </h3>

                <p>
                  {item.description}
                </p>

              </div>

              {/* Arrow */}

              <div className="fc-ecosystem-arrow">{"\u2192"}</div>

            </Link>
          ))}

        </div>

      </div>
    </section>
  );
}

