import PageHero from "@/components/shared/PageHero";

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Farm Chain"
        subtitle="Enterprise Blockchain for Agriculture"
      />

      <section className="py-5">
        <div className="container">

          <h2>Vision</h2>

          <p>

            Farm Chain empowers agriculture,
            enterprises and developers
            through secure blockchain technology.

          </p>

        </div>
      </section>
    </>
  );
}