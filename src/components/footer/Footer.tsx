import Link from "next/link";
import Image from "next/image";
import { footerColumns } from "@/data/farmchain/footer";

const socialLinks = [{ label: "Facebook", short: "facebook", href: "https://www.facebook.com/fmcchain", icon: <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.3-1.6 1.6-1.6h1.7V3.5c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.2H7.3V13h2.8v8h3.4Z" /> }, { label: "X", short: "x", href: "https://x.com/Farm_Chain_", icon: <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.9 5.8 22H2.7l7.3-8.4L2.2 2h6.5l4.4 6.5L18.9 2Zm-1.1 18h1.7L7.7 3.9H5.9L17.8 20Z" /> }, { label: "Instagram", short: "instagram", href: "https://www.instagram.com/farm_chain/", icon: <><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2.2" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2.2" /><circle cx="17.8" cy="6.5" r="1.3" /></> }, { label: "Telegram", short: "telegram", href: "https://t.me/fmcchain", icon: <path d="m21.8 3.2-3.3 17.1c-.2 1.2-.9 1.5-1.9.9l-5.3-3.9-2.6 2.5c-.3.3-.5.5-1 .5l.4-5.4 9.8-8.9c.4-.4-.1-.6-.6-.2L5.2 13.5.1 11.9c-1.1-.3-1.1-1 .2-1.5L20 2.8c.9-.3 1.8.2 1.8.4Z" /> }, { label: "GitHub", short: "github", href: "https://github.com/farmlabspltd", icon: <path d="M12 .8a11.2 11.2 0 0 0-3.5 21.8c.6.1.8-.3.8-.6v-2.1c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.6-1.3-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 .1.7 2.1 3.5 1.5.1-.7.4-1.2.7-1.5-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.5-2.7 5.5-5.3 5.8.4.3.8 1 .8 2v2.7c0 .3.2.7.8.6A11.2 11.2 0 0 0 12 .8Z" /> }];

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
                    className={"fc-social-" + social.short}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">{social.icon}</svg>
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

            <span>|</span>

            <Link href="/disclaimer">
              Disclaimer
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





