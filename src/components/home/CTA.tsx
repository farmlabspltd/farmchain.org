import Link from "next/link";

export default function CTA() {

    return (

        <section className="py-5 text-center">

            <div className="container">

                <h2>

                    Ready to Build on Farm Chain?

                </h2>

                <p>

                    Join developers, validators,
                    enterprises and innovators.

                </p>

                <Link
                    href="/developers"
                    className="btn btn-success"
                >

                    Start Building

                </Link>

            </div>

        </section>

    );

}