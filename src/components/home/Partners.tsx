import partners from "@/data/partners";

export default function Partners() {
  return (
    <section className="py-5">

      <div className="container">

        <div className="text-center mb-5">

          <h2>Technology Partners</h2>

        </div>

        <div className="row text-center">

          {partners.map((partner) => (

            <div
              className="col-lg-2 col-md-4 col-6 mb-4"
              key={partner}
            >

              <div className="card p-4 h-100">

                <h5>{partner}</h5>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}