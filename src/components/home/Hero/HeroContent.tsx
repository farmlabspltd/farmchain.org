"use client";

import Button from "@/components/ui/Button";

export default function HeroContent() {
  return (
    <div>

      <span className="fc-badge">
        Enterprise Blockchain
      </span>

      <h1>
        Farm Chain
      </h1>

      <h2>
        Powering Agriculture,
        Supply Chain,
        and Enterprise Web3
      </h2>

      <p>
        Build scalable decentralized applications using
        Farm Chain's EVM-compatible blockchain infrastructure.
      </p>

      <div className="d-flex gap-3 mt-4">

        <Button href="/docs">
          Documentation
        </Button>

        <Button
          href="/developers"
          variant="secondary"
        >
          Start Building
        </Button>

      </div>

    </div>
  );
}