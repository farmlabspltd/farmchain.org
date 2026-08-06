import Image from "next/image";
import Link from "next/link";
import Navigation from "./Navigation";

export default function Header() {
  return (
    <header className="py-3 border-bottom">
      <div className="container d-flex justify-content-between align-items-center">

        <Link href="/">

          <Image
            src="/assets/images/logo.svg"
            alt="Farm Chain"
            width={220}
            height={45}
            priority
          />

        </Link>

        <Navigation />

      </div>
    </header>
  );
}