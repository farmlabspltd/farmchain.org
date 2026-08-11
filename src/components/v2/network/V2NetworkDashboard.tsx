"use client";

import { useEffect, useState } from "react";

interface NetworkData {
  status: string;
  blockHeight: number;
  chainId: number;
  gasPrice: string;
  latestBlock: {
    number: number;
    timestamp: number;
    hash: string;
  };
  network: string;
  token: string;
  consensus: string;
  blockTime: string;
}

export default function V2NetworkDashboard() {
  const [data, setData] =
    useState<NetworkData | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState(false);

  async function loadNetwork() {
    try {
      setError(false);

      const response = await fetch(
        "/api/network",
        {
          cache: "no-store",
        }
      );

      if (!response.ok) {
        throw new Error(
          "Network request failed"
        );
      }

      const result =
        (await response.json()) as NetworkData;

      setData(result);

    } catch (error) {
      console.error(error);
      setError(true);

    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadNetwork();

    const interval = setInterval(
      loadNetwork,
      10000
    );

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="fc-v2-network-dashboard">

      <div className="container">

        {/* Header */}

        <div className="fc-v2-network-dashboard-header">

          <div>
            <span className="fc-v2-section-eyebrow">
              NETWORK
            </span>

            <h2>
              Farm Chain Network
            </h2>

            <p>
              Real-time information from
              the Farm Chain blockchain.
            </p>
          </div>

          <div
            className={
              data && !error
                ? "fc-v2-network-status online"
                : "fc-v2-network-status"
            }
          >
            <span />

            {loading
              ? "Connecting..."
              : error
              ? "Offline"
              : "Mainnet Operational"}
          </div>

        </div>

        {/* Stats */}

        <div className="fc-v2-network-grid">

          <NetworkCard
            label="Block Height"
            value={
              loading
                ? "..."
                : error
                ? "—"
                : data?.blockHeight.toLocaleString() ?? "—"
            }
          />

          <NetworkCard
            label="Chain ID"
            value={
              loading
                ? "..."
                : error
                ? "—"
                : String(data?.chainId ?? "—")
            }
          />

          <NetworkCard
            label="Native Token"
            value="FMC"
          />

          <NetworkCard
            label="Consensus"
            value="IBFT"
          />

          <NetworkCard
            label="Block Time"
            value="10 sec"
          />

          <NetworkCard
            label="Network"
            value="EVM"
          />

          <NetworkCard
            label="Latest Block"
            value={
              loading
                ? "..."
                : error
                ? "—"
                : data?.latestBlock.number.toLocaleString() ?? "—"
            }
          />

          <NetworkCard
            label="Gas Price"
            value={
              loading
                ? "..."
                : error
                ? "—"
                : formatGasPrice(
                    data?.gasPrice
                  )
            }
          />

        </div>

      </div>

    </section>
  );
}

function NetworkCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="fc-v2-network-card-item">

      <span>{label}</span>

      <strong>{value}</strong>

    </div>
  );
}

function formatGasPrice(
  hex?: string
) {
  if (!hex) {
    return "—";
  }

  try {
    const wei = BigInt(hex);

    const gwei =
      Number(wei) / 1_000_000_000;

    return `${gwei.toFixed(4)} Gwei`;

  } catch {
    return "—";
  }
}