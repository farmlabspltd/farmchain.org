
import Link from "next/link";
import developerResources from "@/data/farmchain/developers";

export default function DeveloperHub() {
  return (
    <section className="fc-developers">
      <div className="fc-developers-glow" />

      <div className="container">
        <div className="fc-developers-heading">
          <span className="fc-section-eyebrow">
            DEVELOPERS
          </span>

          <h2>
            Build on <span>Farm Chain</span>
          </h2>

          <p>
            Everything you need to build, test and deploy
            powerful decentralized applications on the
            Farm Chain network.
          </p>
        </div>

        <div className="fc-developer-grid">
          {developerResources.map((resource) => {
            const content = (
              <>
                <div className="fc-developer-icon">
                  {resource.icon}
                </div>

                <div className="fc-developer-content">
                  <h3>{resource.title}</h3>
                  <p>{resource.description}</p>
                </div>

                <span className="fc-developer-arrow">
                  {resource.external ? "\u2197" : "\u2192"}
                </span>
              </>
            );

            return resource.external ? (
              <a
                key={resource.id}
                href={resource.href}
                target="_blank"
                rel="noopener noreferrer"
                className="fc-developer-card"
              >
                {content}
              </a>
            ) : (
              <Link
                key={resource.id}
                href={resource.href}
                className="fc-developer-card"
              >
                {content}
              </Link>
            );
          })}
        </div>

        <div className="fc-developer-cta">
          <Link
            href="/docs"
            className="fc-build-button"
          >
            Start Building
            <span>↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}



