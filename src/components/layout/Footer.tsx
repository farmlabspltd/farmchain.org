import Link from "next/link";

export default function Footer() {
  return (
    <footer className="py-5 mt-5 border-top">

      <div className="container">

        <div className="row">

          <div className="col-lg-6">

            <h4>Farm Chain</h4>

            <p>
              Enterprise Blockchain for Agriculture,
              Supply Chain,
              Tokenization,
              and Web3 Applications.
            </p>

          </div>

          <div className="col-lg-6 text-lg-end">

            <Link href="/docs">Documentation</Link>

            {" | "}

            <Link href="/developers">Developers</Link>

            {" | "}

            <Link href="/contact">Contact</Link>

          </div>

        </div>

        <hr />

        <p className="text-center mb-0">
          © {new Date().getFullYear()} Farm Chain. All rights reserved.
        </p>

      </div>

    </footer>
  );
}