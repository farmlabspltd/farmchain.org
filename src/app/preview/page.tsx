import Header from "@/components/navigation/Header";
import Hero from "@/components/hero/Hero";
import NetworkDashboard from "@/components/network/NetworkDashboard";
import Ecosystem from "@/components/ecosystem/Ecosystem";
import DeveloperHub from "@/components/developers/DeveloperHub";
import Footer from "@/components/footer/Footer";

export default function PreviewPage() {
  return (
    <main className="fc-page">

      <Header />

      <Hero />

      <NetworkDashboard />

      <Ecosystem />

      <DeveloperHub />

      <Footer />

    </main>
  );
}
