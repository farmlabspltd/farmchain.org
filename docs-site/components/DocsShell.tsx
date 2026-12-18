"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  Search, Menu, X, ChevronDown, ChevronRight,
  ExternalLink, BookOpen, ArrowUpRight, Copy, Check,
} from "lucide-react";
import { docsNavigation } from "../data/navigation";

export default function DocsShell() {
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState<string[]>([
    "GETTING STARTED", "NETWORK",
  ]);
  const [copied, setCopied] = useState(false);

  const filtered = useMemo(() => docsNavigation.map(group => ({
    ...group,
    items: group.items.filter(item =>
      item.title.toLowerCase().includes(query.toLowerCase())
    ),
  })).filter(group => group.items.length > 0), [query]);

  const toggleGroup = (title: string) => {
    setExpanded(prev =>
      prev.includes(title)
        ? prev.filter(item => item !== title)
        : [...prev, title]
    );
  };

  const copyRpc = async () => {
    await navigator.clipboard.writeText("https://rpc.fmcscan.com");
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="docs-app">
      <header className="docs-header">
        <div className="docs-brand">
          <Link href="/" aria-label="Farm Chain documentation home">
            <Image src="/logo.svg" alt="Farm Chain" width={158} height={48} priority />
          </Link>
          <span className="brand-divider" />
          <span className="docs-label">DOCS</span>
        </div>

        <div className="header-center">
          <label className="search-box">
            <Search size={17} />
            <input
              value={query}
              onChange={event => setQuery(event.target.value)}
              placeholder="Search documentation..."
              aria-label="Search documentation"
            />
            <kbd>SEARCH</kbd>
          </label>
        </div>

        <nav className="header-links">
          <Link href="https://farmchain.org" target="_blank" rel="noopener noreferrer">Website <ExternalLink size={13} /></Link>
          <Link href="https://fmcscan.com" target="_blank" rel="noopener noreferrer">Explorer <ExternalLink size={13} /></Link>
          <Link href="https://github.com/farmlabspltd/farmchain.org" target="_blank" rel="noopener noreferrer">
            GitHub <ExternalLink size={13} />
          </Link>
        </nav>

        <button className="mobile-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle navigation">
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </header>

      <div className="docs-layout">
        <aside className={`docs-sidebar ${mobileOpen ? "mobile-open" : ""}`}>
          <div className="sidebar-heading">DOCUMENTATION</div>

          {filtered.map(group => {
            const isOpen = expanded.includes(group.title) || query.length > 0;
            return (
              <section className="nav-group" key={group.title}>
                <button className="nav-group-title" onClick={() => toggleGroup(group.title)}>
                  <span>{group.title}</span>
                  {isOpen ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
                </button>
                {isOpen && (
                  <div className="nav-group-items">
                    {group.items.map(item => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                )}
              </section>
            );
          })}

          {filtered.length === 0 && <p className="no-results">No documentation found.</p>}

          <div className="sidebar-bottom">
            <span className="status-dot" /> Farm Chain Mainnet
            <small>Chain ID: 165</small>
          </div>
        </aside>

        <main className="docs-main">
          <div className="breadcrumb">Documentation <span>/</span> Introduction</div>

          <div className="eyebrow"><span /> OFFICIAL DOCUMENTATION</div>

          <h1>Build on <span>Farm Chain.</span></h1>

          <p className="hero-description">
            Everything you need to understand the network, operate infrastructure,
            develop smart contracts and build applications on Farm Chain.
          </p>

          <div className="hero-actions">
            <Link href="/quickstart" className="primary-button">
              Get started <ArrowUpRight size={17} />
            </Link>
            <Link href="/network/overview" className="secondary-button">
              Explore the network
            </Link>
          </div>

          <div className="content-divider" />

          <section className="welcome-section" id="introduction">
            <div className="section-kicker">INTRODUCTION</div>
            <h2>Welcome to Farm Chain</h2>
            <p>
              Farm Chain is an EVM-compatible blockchain network designed
              to support agricultural applications, supply-chain systems,
              tokenization and decentralized applications.
            </p>
            <p>
              This documentation provides technical information and
              developer guidance for interacting with the Farm Chain network.
            </p>
          </section>

          <section className="network-card-section" id="network">
            <div className="section-kicker">NETWORK INFORMATION</div>
            <h2>Connect to the network</h2>
            <div className="network-grid">
              <article className="network-card">
                <span>NETWORK NAME</span>
                <strong>Farm Chain Mainnet</strong>
              </article>
              <article className="network-card">
                <span>CHAIN ID</span>
                <strong>165</strong>
              </article>
              <article className="network-card">
                <span>NATIVE TOKEN</span>
                <strong>FMC</strong>
              </article>
              <article className="network-card">
                <span>CONSENSUS</span>
                <strong>IBFT</strong>
              </article>
            </div>

            <div className="code-card">
              <div className="code-card-header">
                <span>MAINNET RPC ENDPOINT</span>
                <button onClick={copyRpc} aria-label="Copy RPC endpoint">
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
              <code>https://rpc.fmcscan.com</code>
            </div>
          </section>

          <section className="resource-section">
            <div className="section-kicker">EXPLORE THE DOCUMENTATION</div>
            <h2>Where would you like to start?</h2>
            <div className="resource-grid">
              <Link href="/quickstart" className="resource-card">
                <BookOpen />
                <h3>Getting started</h3>
                <p>Learn how to connect to Farm Chain and get started.</p>
                <span>Read guide <ArrowUpRight size={15} /></span>
              </Link>
              <Link href="/developers" className="resource-card">
                <CodeIcon />
                <h3>Build applications</h3>
                <p>Explore smart contracts, developer tools and integrations.</p>
                <span>Explore guides <ArrowUpRight size={15} /></span>
              </Link>
              <Link href="/api" className="resource-card">
                <ExternalLink />
                <h3>API reference</h3>
                <p>Explore JSON-RPC methods and network interfaces.</p>
                <span>View reference <ArrowUpRight size={15} /></span>
              </Link>
            </div>
          </section>

          <footer className="docs-footer">
            © 2026 Farm Chain. All rights reserved. Powered by Farm Labs Private Limited.
          </footer>
        </main>

        <aside className="docs-toc">
          <div className="toc-title">ON THIS PAGE</div>
          <a href="#introduction">Introduction</a>
          <a href="#network">Network information</a>
          <div className="toc-note">
            <span className="status-dot" />
            Farm Chain Mainnet
            <small>Official documentation</small>
          </div>
        </aside>
      </div>
    </div>
  );
}

function CodeIcon() {
  return <BookOpen />;
}
