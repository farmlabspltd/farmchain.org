export default function Features() {

  const features = [

    "EVM Compatible",

    "Enterprise Security",

    "Fast Transactions",

    "Smart Contracts",

    "Scalable Infrastructure",

    "Open Source",

  ];

  return (

    <section className="py-5 bg-light">

      <div className="container">

        <div className="text-center mb-5">

          <h2>Why Farm Chain?</h2>

        </div>

        <div className="row">

          {features.map((feature) => (

            <div
              className="col-lg-4 col-md-6 mb-4"
              key={feature}
            >

              <div className="card p-4 h-100">

                <h4>{feature}</h4>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>

  );

}