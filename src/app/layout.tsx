import "../styles/index.scss";
import type { Metadata } from "next";
import ThemeProvider from "@/common/ThemeProvider";
import Script from "next/script";
import Header from "@/components/navigation/Header";
import Footer from "@/components/footer/Footer";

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
  metadataBase: new URL("https://farmchain.org"),
  openGraph: { type: "website", url: "https://farmchain.org", siteName: "Farm Chain", title: "Farm Chain | Enterprise Blockchain for Agriculture", description: "Farm Chain is an enterprise-grade EVM blockchain built on Polygon Edge for agriculture, supply chain, tokenization, and Web3 applications.", images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Farm Chain" }] },
  twitter: { card: "summary_large_image", title: "Farm Chain | Enterprise Blockchain for Agriculture", description: "Farm Chain is an enterprise-grade EVM blockchain built on Polygon Edge for agriculture, supply chain, tokenization, and Web3 applications.", images: ["/og-image.png"] },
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
        <Script id="gtm-init" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: "window.dataLayer = window.dataLayer || []; window.dataLayer.push({event: \"gtm.js\", \"gtm.start\": Date.now()});" }} />
        <Script src="https://www.googletagmanager.com/gtm.js?id=GTM-PV8SMQ68" strategy="afterInteractive" />
        <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-PV8SMQ68" height="0" width="0" style={{ display: "none", visibility: "hidden" }} title="Google Tag Manager" /></noscript>
        <ThemeProvider />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
