import V2Header from "@/components/v2/navigation/V2Header";
import V2Hero from "@/components/v2/hero/V2Hero";
import V2NetworkDashboard from "@/components/v2/network/V2NetworkDashboard";
import V2Ecosystem from "@/components/v2/ecosystem/V2Ecosystem";

export default function V2PreviewPage() {
  return (
    <main className="fc-v2-page">
      <V2Header />

      <V2Hero />

      <V2NetworkDashboard />

      <V2Ecosystem />
    </main>
  );
}