import "../styles/index.scss";
import type { Metadata } from "next";
import ThemeProvider from "@/common/ThemeProvider";

export const metadata: Metadata = {
  title: "Farm Chain | Enterprise Blockchain for Agriculture",
  description:
    "Farm Chain is an enterprise-grade EVM blockchain built on Polygon Edge for agriculture, supply chain, tokenization, and Web3 applications.",
  keywords: [
    "Farm Chain",
    "Blockchain",
    "EVM",
    "Polygon Edge",
    "Agriculture",
    "Supply Chain",
    "Web3",
  ],
  icons: {
    icon: "/assets/images/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&family=Poppins:wght@100;200;300;400;500;600;700;800;900&display=swap"
        />
      </head>
      <body suppressHydrationWarning>
        <ThemeProvider />
        {children}
      </body>
    </html>
  );
}