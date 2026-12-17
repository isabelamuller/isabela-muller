"use client";

import { BackButton } from "@/components/Back";
import crowdGif from "@/public/crowd.gif";
import babyIsa from "@/public/baby-isa.png";
import { BottomMenu } from "@/components/BottomMenu";
import Image from "next/image";
import { useState } from "react";
import { information } from "./data";

export const AboutMe = () => {
  const [showBabyMe, setShowBabyMe] = useState(false);

  function handleBabyMe() {
    setShowBabyMe((current) => !current);
  }

  return (
    <main className="min-h-dvh overflow-hidden font-quicksand bg-[#faf9f5]">
      <section className="mx-auto w-full max-w-[650px] p-6 md:pt-20 pt-6 relative">
        <header className="mb-10 flex items-center">
          <h1 className="font-plinko text-[30px]">about me</h1>
        </header>
        <figure className="mb-8 flex">
          <Image
            src="/me-blue.png"
            alt="Isabela Müller"
            width={100}
            height={100}
            loading="eager"
            className="h-auto"
          />
          <Image
            src="/me-red.png"
            alt="Isabela Müller"
            width={100}
            height={100}
            loading="eager"
            className="h-auto"
          />
          <Image
            src="/me-green.png"
            alt="Isabela Müller"
            width={100}
            height={100}
            loading="eager"
            className="h-auto"
          />
        </figure>
        <dl className="grid grid-cols-2 gap-x-10 gap-y-4 text-sm">
          {information.map(([label, value]) => (
            <div key={label}>
              <dt className="text-[11px] opacity-50">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <p
          className="cursor-pointer mt-5 underline decoration-[1px]"
          onClick={handleBabyMe}
        >
          {showBabyMe
            ? "click here to hide baby me"
            : "click here to see baby me"}
        </p>
        <BackButton />
        <div
          aria-hidden={!showBabyMe}
          className={`
    relative mx-auto w-[200px]
    xl:absolute xl:top-20 xl:right-[-240px]
    xl:mt-0 xl:w-[300px]
    z-50 pointer-events-none
    ${showBabyMe ? "block" : "hidden"}
  `}
          style={{
            aspectRatio: `${babyIsa.width} / ${babyIsa.height}`,
          }}
        >
          <Image
            src={babyIsa}
            alt="Baby Isa"
            fill
            sizes="(min-width: 1280px) 300px, 200px"
            className="object-contain"
          />
        </div>
      </section>
      <Image
        className="absolute md:bottom-5 bottom-13 left-1/2 -translate-x-1/2 w-[330px] h-auto"
        src={crowdGif}
        style={{
          aspectRatio: `${crowdGif.width} / ${crowdGif.height}`,
        }}
        alt=""
        width={330}
        height={100}
        loading="eager"
        unoptimized
      />
      <BottomMenu />
    </main>
  );
};
