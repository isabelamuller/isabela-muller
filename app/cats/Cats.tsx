"use client";

import { BottomMenu } from "@/components/BottomMenu";
import { Postcard } from "@/components/Postcard";
import { MemoryPhoto } from "@/components/Postcard/MemoryPhoto";
import Image from "next/image";

export default function Cats() {
  return (
    <main
      className="relative min-h-dvh font-quicksand bg-cover bg-center"
      style={{
        backgroundImage: `
          linear-gradient(
            rgba(45, 25, 10, 0.12),
            rgba(45, 25, 10, 0.12)
          ),
          url('/corkboard1.jpg')
        `,
      }}
    >
      <section className="mx-auto w-full max-w-[850px] px-8 pt-10 pb-32 md:pb-0 md:pt-16">
        <header className="relative mb-14 w-fit max-w-full bg-[#faf9f5] px-6 py-4 mx-auto shadow-[3px_5px_10px_#00000035]">
          <span
            className="absolute -top-3 left-1/2
              h-6 w-24 -translate-x-1/2 
              bg-[#e9dbb5]/80
              shadow-[0px_1px_2px_#00000015]"
          />
          <h1 className="font-plinko text-[30px] text-[#282828]">my cats</h1>
          <p className="mt-2 text-xs">
            click on a postcard to read what's on the back!
          </p>
        </header>
        <Image
          src="/acatcanpurr.jpg"
          alt=""
          width={300}
          height={100}
          className="absolute md:top-40 md:left-10 bottom-10 left-20"
        />
        <div
          className="grid grid-cols-1 justify-items-center
            gap-y-12 sm:grid-cols-2
            sm:gap-x-16 md:gap-y-14"
        >
          <Postcard
            image="/nico3.jpeg"
            name="Nico"
            stamp="/nico-stamp.PNG"
            description="Nico was found wandering the streets one day and hasn't left since. He's the sweetest cuddliest boy. Certified good boi :)"
            pinColor="#c92b2b"
          />
          <Postcard
            image="/zeca-post.jpg"
            name="Zeca"
            stamp="/zeca-stamp.jpeg"
            description="Zeca was adopted from the pet shop across my building. He's super affectionate and loves playing with his annoying ball."
            pinColor="#315fa8"
          />
          <Postcard
            image="/mimo.jpg"
            name="Mimo"
            stamp="/mimo-stamp.jpeg"
            description="Mimo was my childhood cat. We grew up together. He was super bossy and hated everyone. But he loved me and I loved him."
            pinColor="#d4a72c"
            birthYear={2011}
            deathYear={2024}
          />
          <Postcard
            image="/cookie.jpeg"
            name="Cookie"
            stamp="/cookie-stamp.jpeg"
            description="Cookie lived with my grandparents on their farm. He was the first cat I truly loved. He was super talkative and somewhat philosophical. I miss him dearly."
            pinColor="#419a33"
            birthYear={2007}
            deathYear={2025}
          />
          <MemoryPhoto
            image="/mimo-2011.JPG"
            caption="mimo, 2011"
            className="mt-6 ml-2 
      xl:absolute xl:right-20 xl:top-30
      xl:mt-0 xl:ml-0 xl:mr-8"
          />
          <MemoryPhoto
            image="/cookie-2011.JPG"
            caption="cookie, 2011"
            className="mt-6 ml-2 
      xl:absolute xl:left-20 xl:top-70
      xl:mt-0 xl:ml-0 xl:mr-8"
          />
          <MemoryPhoto
            image="/nico9.jpg"
            caption="nico and I sleeping, 2026"
            className="mt-6 ml-2 
      xl:absolute xl:right-30 xl:bottom-50
      xl:mt-0 xl:ml-0 xl:mr-8"
          />
        </div>
      </section>
      <BottomMenu />
    </main>
  );
}
