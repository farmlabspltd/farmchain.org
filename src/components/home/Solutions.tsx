export default function Solutions() {

  const items = [

    "Agriculture",

    "Supply Chain",

    "Food Traceability",

    "Carbon Credits",

    "Digital Identity",

    "Asset Tokenization",

  ];

  return (

    <section className="py-5">

      <div className="container">

        <div className="text-center mb-5">

          <h2>Solutions</h2>

        </div>

        <div className="row">

          {items.map((item) => (

            <div
              className="col-lg-4 col-md-6 mb-4"
              key={item}
            >

              <div className="card h-100 p-4">

                <h4>{item}</h4>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>

  );

}