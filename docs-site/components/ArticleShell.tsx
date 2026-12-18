import Image from "next/image";
import Link from "next/link";
import { docsNavigation } from "../data/navigation";

export default function ArticleShell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="docs-app">
      <header className="docs-header">
        <div className="docs-brand">
          <Link href="/"><Image src="/logo.svg" alt="Farm Chain" width={158} height={48} priority /></Link>
          <span className="brand-divider" />
          <span className="docs-label">DOCS</span>
        </div>
        <nav className="header-links">
          <Link href="https://farmchain.org" target="_blank" rel="noopener noreferrer">Website ↗</Link>
          <Link href="https://fmcscan.com" target="_blank" rel="noopener noreferrer">Explorer ↗</Link>
          <Link href="https://github.com/farmlabspltd/farmchain.org" target="_blank" rel="noopener noreferrer">GitHub ↗</Link>
        </nav>
      </header>
      <div className="docs-layout">
        <aside className="docs-sidebar">
          <div className="sidebar-heading">DOCUMENTATION</div>
          {docsNavigation.map(group => (
            <section className="nav-group" key={group.title}>
              <div className="nav-group-title">{group.title}</div>
              <div className="nav-group-items">
                {group.items.map(item => <Link key={item.href} href={item.href}>{item.title}</Link>)}
              </div>
            </section>
          ))}
          <div className="sidebar-bottom"><span className="status-dot" /> Farm Chain Mainnet<small>Chain ID: 165</small></div>
        </aside>
        <main className="docs-main article-main">
          <div className="breadcrumb"><Link href="/">Documentation</Link><span>/</span>{title}</div>
          <div className="eyebrow"><span /> FARM CHAIN DOCUMENTATION</div>
          <h1 className="article-title">{title}</h1>
          <div className="content-divider" />
          <article className="article-content">{children}</article>
          <footer className="docs-footer">© 2026 Farm Chain. All rights reserved. Powered by Farm Labs Private Limited.</footer>
        </main>
        <aside className="docs-toc">
          <div className="toc-title">DOCUMENTATION</div>
          <Link href="/">Introduction</Link>
          <Link href="/network/overview">Network Overview</Link>
          <Link href="/developers">Developer Guides</Link>
          <div className="toc-note"><span className="status-dot" />Farm Chain Mainnet<small>Official documentation</small></div>
        </aside>
      </div>
    </div>
  );
}
