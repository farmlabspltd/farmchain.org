import Link from "next/link";
import Image from "next/image";
import { footerColumns } from "@/data/farmchain/footer";

const socialLinks = [
  { label: "X", href: "#" },
  { label: "TG", href: "#" },
  { label: "GH", href: "https://github.com/farmlabspltd/farmchain.org" },
  { label: "YT", href: "#" },
  { label: "IN", href: "#" },
];

export default function Footer() {
  return (
    <footer className="fc-footer">

      <div className="container">

        {/* Main Footer */}

        <div className="fc-footer-main">

          {/* Brand */}

          <div className="fc-footer-brand">

            <Link
              href="/"
              className="fc-footer-logo"
            >
              <Image src="/assets/images/logo.svg" alt="Farm Chain" width={180} height={44} />
            </Link>

            <p className="fc-footer-tagline">
              The blockchain for the global
              agriculture economy.
            </p>

            <p className="fc-footer-description">
              Building the future of agriculture
              through decentralized infrastructure,
              innovation and real-world impact.
            </p>

            {/* Network Status */}

            <div className="fc-footer-status">

              <span className="fc-status-dot" />

              <div>
                <strong>
                  Mainnet Operational
                </strong>

                <small>
                  Network is live and secure
                </small>
              </div>

            </div>

            {/* Network Info */}

            <div className="fc-footer-network-info">

              <div>
                <strong>
                  Network ID: 165
                </strong>

                <span>
                  EVM Compatible
                </span>
              </div>

              <div>
                <strong>
                  Native Token: FMC
                </strong>

                <span>
                  Farm Chain Token
                </span>
              </div>

            </div>

            {/* Social */}

            <div className="fc-footer-social">

              <span>
                Stay Connected
              </span>

              <div>
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                  >
                    {social.label}
                  </a>
                ))}
              </div>

            </div>

          </div>

          {/* Navigation Columns */}

          <div className="fc-footer-columns">

            {footerColumns.map((column) => (
              <div
                key={column.title}
                className="fc-footer-column"
              >

                <h3>
                  {column.title}
                </h3>

                <ul>

                  {column.links.map((link) => (
                   <li key={link.label}>
                     {link.external ? (
                       <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                       >
                        <span>{"\u203A"}</span>
                        {link.label}
                      </a>
                     ) : (
                       <Link href={link.href}>
                        <span>{"\u203A"}</span>
                        {link.label}
                       </Link>
                     )}
                   </li>
                  ))}

                </ul>

              </div>
            ))}

          </div>

        </div>

        {/* Newsletter */}

        <div className="fc-footer-newsletter">

          <div className="fc-newsletter-icon">
            {"\u2709"}
          </div>

          <div className="fc-newsletter-content">

            <h3>
              Stay Updated with Farm Chain
            </h3>

            <p>
              Subscribe for the latest news,
              updates and ecosystem insights.
            </p>

          </div>
</div>

        {/* Bottom */}

        <div className="fc-footer-bottom">

          <p>{"\u00A9"} 2026 Farm Chain. All rights reserved. Powered by Farm Labs Private Limited.</p>

          <div className="fc-footer-legal">

            <Link href="/contact">
              Privacy Policy
            </Link>

            <span>|</span>

            <Link href="/contact">
              Terms of Service
            </Link>

            <span>|</span>

            <Link href="/contact">
              Cookies
            </Link>

          </div>

          <button
            type="button"
            className="fc-language"
          >{"\u25CE"} English <span>{"\u25B4"}</span></button>

        </div>

      </div>

    </footer>
  );
}




