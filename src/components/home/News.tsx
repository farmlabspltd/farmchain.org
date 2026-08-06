import news from "@/data/news";

export default function News() {
  return (
    <section className="py-5 bg-light">

      <div className="container">

        <div className="text-center mb-5">

          <h2>Latest News</h2>

        </div>

        <div className="row">

          {news.map((item) => (

            <div
              className="col-lg-4 mb-4"
              key={item.title}
            >

              <div className="card h-100 p-4">

                <small className="text-success">

                  {item.date}

                </small>

                <h4 className="mt-3">

                  {item.title}

                </h4>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}