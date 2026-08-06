import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import HeroContent from "./HeroContent";
import HeroVisual from "./HeroVisual";
import Background from "./Background";

export default function Hero() {
  return (
    <Section className="fc-hero">

      <Background />

      <Container>

        <div className="row align-items-center">

          <div className="col-lg-6">
            <HeroContent />
          </div>

          <div className="col-lg-6">
            <HeroVisual />
          </div>

        </div>

      </Container>

    </Section>
  );
}