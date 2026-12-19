"use client";

import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import navigation from "@/data/farmchain/navigation";
import { useState } from "react";

export default function Header() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenus = () => { setOpenMenu(null); setMobileOpen(false); };

  return (
    <header className="fc-header">
      <div className="container">
        <div className="fc-header-inner">
          <Link href="/" className="fc-logo" aria-label="Farm Chain Home">
            <Image src="/assets/images/logo.svg" alt="Farm Chain" width={180} height={44} priority />
          </Link>

          <nav className="fc-desktop-nav" aria-label="Main navigation">
            <ul>
              {navigation.map((item) => {
                const isOpen = openMenu === item.label;
                const menuId = `fc-menu-${item.label.toLowerCase()}`;
                return (
                  <li key={item.label} onMouseEnter={() => setOpenMenu(item.label)} onMouseLeave={() => setOpenMenu(null)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setOpenMenu(null); }} onKeyDown={(event) => { if (event.key === "Escape") setOpenMenu(null); }}>
                    <button type="button" className="fc-nav-button" aria-haspopup="true" aria-expanded={isOpen} aria-controls={menuId} onFocus={() => setOpenMenu(item.label)} onClick={() => setOpenMenu(isOpen ? null : item.label)}>
                      {item.label}<span className="fc-chevron" aria-hidden="true">{"\u2304"}</span>
                    </button>
                    {isOpen && item.children && (
                      <div className="fc-dropdown" id={menuId}>
                        {item.children.map((child) => (
                          child.href.startsWith("https://") ? (
                            <a key={child.label} href={child.href} target="_blank" rel="noopener noreferrer" className="fc-dropdown-item" onClick={() => setOpenMenu(null)}>
                              <strong>{child.label}</strong>{child.description && <span>{child.description}</span>}
                            </a>
                          ) : (
                            <Link key={child.label} href={child.href as Route} className="fc-dropdown-item" onClick={() => setOpenMenu(null)}>
                              <strong>{child.label}</strong>{child.description && <span>{child.description}</span>}
                            </Link>
                          )
                        ))}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <a href="https://fmcscan.com" target="_blank" rel="noopener noreferrer" className="fc-explorer-button">
            Launch Explorer <span aria-hidden="true">{"\u2197"}</span>
          </a>

          <button type="button" className="fc-mobile-button" onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileOpen} aria-controls="fc-mobile-navigation">
            <span /><span /><span />
          </button>
        </div>

        {mobileOpen && (
          <nav className="fc-mobile-nav" id="fc-mobile-navigation" aria-label="Mobile navigation">
            {navigation.map((item) => (
              <div key={item.label} className="fc-mobile-group">
                <div className="fc-mobile-title">{item.label}</div>
                {item.children?.map((child) => (
                  child.href.startsWith("https://") ? (
                    <a key={child.label} href={child.href} target="_blank" rel="noopener noreferrer" onClick={closeMenus}>{child.label} <span aria-hidden="true">{"\u2197"}</span></a>
                  ) : (
                    <Link key={child.label} href={child.href as Route} onClick={closeMenus}>{child.label}</Link>
                  )
                ))}
              </div>
            ))}
            <a href="https://fmcscan.com" target="_blank" rel="noopener noreferrer" className="fc-explorer-button mobile" onClick={closeMenus}>Launch Explorer <span aria-hidden="true">{"\u2197"}</span></a>
          </nav>
        )}
      </div>
    </header>
  );
}



