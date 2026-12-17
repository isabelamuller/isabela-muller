"use client";

import Image from "next/image";
import { useState } from "react";

interface PostcardProps {
  image: string;
  name: string;
  description: string;
  rotation?: number;
  pinColor?: string;
  stamp: string;
  birthYear?: number;
  deathYear?: number;
}

export const Postcard = ({
  image,
  name,
  description,
  pinColor = "#c92b2b",
  stamp,
  birthYear,
  deathYear,
}: PostcardProps) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const isDeceased = deathYear !== undefined;

  return (
    <button
      type="button"
      onClick={() => setIsFlipped((current) => !current)}
      className="relative w-full max-w-[300px] cursor-pointer
        transition-transform duration-300 hover:z-20"
    >
      <span
        className="absolute -top-2 left-1/2 -translate-x-1/2
          z-30 size-4 rounded-full pointer-events-none"
        style={{
          background: `radial-gradient(circle at 30% 25%, #ffffff80, ${pinColor} 50%, #00000080)`,
          backgroundColor: pinColor,
          boxShadow: "3px 5px 5px #00000055",
        }}
      />
      <span className="block [perspective:1200px]">
        <span
          className="relative block aspect-[4/3] w-full
            [transform-style:preserve-3d]
            transition-transform duration-700
            ease-[cubic-bezier(0.22,1,0.36,1)]
            motion-reduce:transition-none"
          style={{
            transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
          }}
        >
          <span
            className="absolute inset-0 block bg-[#faf9f5]
              p-2 shadow-[3px_6px_12px_#00000040]
              [backface-visibility:hidden]
              [-webkit-backface-visibility:hidden]"
          >
            <span className="relative block h-full w-full">
              <Image
                src={image}
                alt={name}
                fill
                sizes="300px"
                className="object-cover"
                draggable={false}
              />
            </span>
          </span>
          <span
            aria-hidden={!isFlipped}
            className="absolute inset-0 flex flex-col
              bg-[#fcf8ed] p-4 text-left
              shadow-[3px_6px_12px_#00000040]
              [transform:rotateY(180deg)]
              [backface-visibility:hidden]
              [-webkit-backface-visibility:hidden]"
          >
            <span className="grid min-h-0 flex-1 grid-cols-[1.3fr_1fr]">
              <span className="overflow-y-auto border-r border-[#c4b9a5] pr-3">
                <span className="block text-lg">
                  {name} {isDeceased && "†"}
                </span>
                {birthYear !== undefined && (
                  <span className="block text-[10px] tracking-wider opacity-60">
                    {birthYear}
                    {` — ${deathYear}`}
                  </span>
                )}
                <span className="mt-3 block text-xs leading-relaxed">
                  {description}
                </span>
              </span>
              <span className="flex flex-col items-end pl-3">
                <span className="block w-[70px] h-[80px] shrink-0">
                  <span className="relative block w-full h-full">
                    <Image
                      src={stamp}
                      alt=""
                      fill
                      sizes="55px"
                      className="object-cover"
                      draggable={false}
                    />
                  </span>
                </span>
                <span className="mt-auto block w-full text-[10px]">
                  To: a cat lover
                </span>
                <span
                  className="block h-5 w-full
                  border-b border-[#c4b9a5]"
                />
                <span
                  className="block h-5 w-full
                  border-b border-[#c4b9a5]"
                />
                <span
                  className="block h-5 w-full
                  border-b border-[#c4b9a5]"
                />
              </span>
            </span>
          </span>
        </span>
      </span>
    </button>
  );
};
