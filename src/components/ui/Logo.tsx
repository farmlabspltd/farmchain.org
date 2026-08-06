import Image from "next/image";
import Link from "next/link";

interface Props {
  width?: number;
}

export default function Logo({
  width = 220,
}: Props) {
  return (
    <Link href="/">
      <Image
        src="/assets/images/logo.svg"
        alt="Farm Chain"
        width={width}
        height={48}
        priority
      />
    </Link>
  );
}