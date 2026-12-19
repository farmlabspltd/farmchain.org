import Hero from "@/components/hero/Hero";
import NetworkDashboard from "@/components/network/NetworkDashboard";
import Ecosystem from "@/components/ecosystem/Ecosystem";
import DeveloperHub from "@/components/developers/DeveloperHub";

export default function Page() {
  return (
    <main className="fc-page">
      <Hero />
      <NetworkDashboard />
      <Ecosystem />
      <DeveloperHub />
    </main>
  );
}
