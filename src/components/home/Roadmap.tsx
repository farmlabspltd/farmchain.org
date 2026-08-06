import roadmap from "@/data/roadmap";

export default function Roadmap() {
  return (
    <section className="py-5 bg-light">
      <div className="container">

        <div className="text-center mb-5">
          <h2>Roadmap</h2>
          <p>Our vision for the future of Farm Chain.</p>
        </div>

        <div className="row">

          {roadmap.map((item) => (

            <div className="col-lg-4 mb-4" key={item.year}>

              <div className="card h-100 p-4">

                <span className="badge bg-success mb-3">
                  {item.year}
                </span>

                <h4>{item.title}</h4>

                <p>{item.description}</p>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}