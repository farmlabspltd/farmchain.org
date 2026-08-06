"use client";

import Image from "next/image";
import FloatingCard from "./FloatingCard";

export default function HeroVisual() {
  return (
    <div className="position-relative text-center">

      <Image
        src="/assets/images/logo.svg"
        alt="Farm Chain"
        width={320}
        height={320}
        priority
      />

      <div
        style={{
          position: "absolute",
          top: "20px",
          right: "0",
        }}
      >
        <FloatingCard
          title="Validators"
          value="150+"
        />
      </div>

      <div
        style={{
          position: "absolute",
          bottom: "30px",
          left: "0",
        }}
      >
        <FloatingCard
          title="Block Time"
          value="10 sec"
        />
      </div>

    </div>
  );
}