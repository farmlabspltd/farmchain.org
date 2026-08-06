import ecosystem from "@/data/ecosystem";

export default function Ecosystem() {

    return (

        <section className="py-5 bg-light">

            <div className="container">

                <div className="text-center mb-5">

                    <h2>Ecosystem</h2>

                    <p>
                        Everything developers and users need.
                    </p>

                </div>

                <div className="row">

                    {ecosystem.map((item) => (

                        <div
                            className="col-lg-4 mb-4"
                            key={item.title}
                        >

                            <div className="card h-100 p-4">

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