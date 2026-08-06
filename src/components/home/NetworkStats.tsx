export default function NetworkStats() {
  const stats = [
    { title: "Chain ID", value: "165" },
    { title: "Consensus", value: "PolyBFT" },
    { title: "Block Time", value: "10 sec" },
    { title: "EVM Compatible", value: "100%" },
  ];

  return (
    <section className="py-5">
      <div className="container">

        <div className="text-center mb-5">
          <h2>Network Overview</h2>
          <p>Fast, Secure and Enterprise Ready Blockchain</p>
        </div>

        <div className="row">

          {stats.map((item) => (

            <div className="col-lg-3 col-md-6 mb-4" key={item.title}>

              <div className="card h-100 text-center p-4">

                <h3 className="text-success">
                  {item.value}
                </h3>

                <p className="mb-0">
                  {item.title}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}