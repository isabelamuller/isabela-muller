"use client";

import { BottomMenu } from "@/components/BottomMenu";
import { Postcard } from "@/components/Postcard";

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
            aria-hidden="true"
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
        <div
          className="grid grid-cols-1 justify-items-center
            gap-y-12 sm:grid-cols-2
            sm:gap-x-16 md:gap-y-14"
        >
          <div className="relative w-full max-w-[300px] hover:z-30">
            <Postcard
              image="/nico3.jpeg"
              name="Nico"
              stamp="/nico-stamp.PNG"
              description="Professional napper, full-time troublemaker and the love of my life."
              pinColor="#c92b2b"
            />
          </div>
          <div className="relative w-full max-w-[300px] hover:z-30">
            <Postcard
              image="/zeca-post.jpg"
              name="Zeca"
              stamp="/zeca-stamp.jpeg"
              description="Another day, another nap."
              pinColor="#315fa8"
            />
          </div>
          <div className="relative w-full max-w-[300px] hover:z-30">
            <Postcard
              image="/mimo.jpg"
              name="Mimo"
              stamp="/mimo-stamp.jpeg"
              description="A little postcard from my favourite boy."
              pinColor="#d4a72c"
              birthYear={2011}
              deathYear={2024}
            />
          </div>
          <div className="relative w-full max-w-[300px] hover:z-30">
            <Postcard
              image="/cookie.jpeg"
              name="Cookie"
              stamp="/cookie-stamp.jpeg"
              description="A little postcard from my favourite boy."
              pinColor="#d4a72c"
              birthYear={2007}
              deathYear={2025}
            />
          </div>
        </div>
      </section>
      <BottomMenu />
    </main>
  );
}
