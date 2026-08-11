"use client";

import Image from "next/image";
import Link from "next/link";
import navigation from "@/data/v2/navigation";
import { useState } from "react";

export default function V2Header() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fc-v2-header">
      <div className="container">
        <div className="fc-v2-header-inner">

          {/* Logo */}
          <Link
            href="/"
            className="fc-v2-logo"
            aria-label="Farm Chain Home"
          >
            <Image
              src="/assets/images/logo.svg"
              alt="Farm Chain"
              width={180}
              height={44}
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="fc-v2-desktop-nav">
            <ul>
              {navigation.map((item) => (
                <li
                  key={item.label}
                  onMouseEnter={() => setOpenMenu(item.label)}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <button
                    type="button"
                    className="fc-v2-nav-button"
                    aria-expanded={openMenu === item.label}
                  >
                    {item.label}

                    <span className="fc-v2-chevron">
                      ↓
                    </span>
                  </button>

                  {openMenu === item.label && item.children && (
                    <div className="fc-v2-dropdown">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="fc-v2-dropdown-item"
                        >
                          <strong>{child.label}</strong>

                          {child.description && (
                            <span>
                              {child.description}
                            </span>
                          )}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Explorer */}
          <Link
            href="/"
            className="fc-v2-explorer-button"
          >
            Launch Explorer
            <span>↗</span>
          </Link>

          {/* Mobile Button */}
          <button
            type="button"
            className="fc-v2-mobile-button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
          >
            <span />
            <span />
            <span />
          </button>

        </div>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <div className="fc-v2-mobile-nav">
            {navigation.map((item) => (
              <div
                key={item.label}
                className="fc-v2-mobile-group"
              >
                <div className="fc-v2-mobile-title">
                  {item.label}
                </div>

                {item.children?.map((child) => (
                  <Link
                    key={child.label}
                    href={child.href}
                    onClick={() => setMobileOpen(false)}
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            ))}

            <Link
              href="/"
              className="fc-v2-explorer-button mobile"
              onClick={() => setMobileOpen(false)}
            >
              Launch Explorer
              <span>↗</span>
            </Link>
          </div>
        )}

      </div>
    </header>
  );
}