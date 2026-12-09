"use client";

import Image from "next/image";
import Link from "next/link";
import navigation from "@/data/farmchain/navigation";
import { useState } from "react";

export default function Header() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fc-header">
      <div className="container">
        <div className="fc-header-inner">

          {/* Logo */}
          <Link
            href="/"
            className="fc-logo"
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
          <nav className="fc-desktop-nav">
            <ul>
              {navigation.map((item) => (
                <li
                  key={item.label}
                  onMouseEnter={() => setOpenMenu(item.label)}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <button
                    type="button"
                    className="fc-nav-button"
                    aria-expanded={openMenu === item.label}
                  >
                    {item.label}

                    <span className="fc-chevron">
                      ⌄
                    </span>
                  </button>

                  {openMenu === item.label && item.children && (
                    <div className="fc-dropdown">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="fc-dropdown-item"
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
            className="fc-explorer-button"
          >
            Launch Explorer
            <span>↗</span>
          </Link>

          {/* Mobile Button */}
          <button
            type="button"
            className="fc-mobile-button"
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
          <div className="fc-mobile-nav">
            {navigation.map((item) => (
              <div
                key={item.label}
                className="fc-mobile-group"
              >
                <div className="fc-mobile-title">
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
              className="fc-explorer-button mobile"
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
