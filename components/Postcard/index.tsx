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
            className="absolute inset-0 flex flex-col
              bg-[#fcf8ed] p-4 text-left
              shadow-[3px_6px_12px_#00000040]
              [transform:rotateY(180deg)]
              [backface-visibility:hidden]
              [-webkit-backface-visibility:hidden]"
            style={{
              backgroundImage: `
                radial-gradient(
                  ellipse at center,
                  transparent 30%,
                  rgba(160, 125, 70, 0.09) 100%
                )
              `,
            }}
          >
            <span className="grid min-h-0 flex-1 grid-cols-[1.3fr_1fr]">
              <span className="min-w-0 overflow-y-auto border-r border-[#c4b9a5] pr-3">
                <span className="block font-serif text-2xl italic leading-tight text-[#514438]">
                  {name} {isDeceased && "†"}
                </span>
                {birthYear !== undefined && (
                  <span className="mt-1 block text-[10px] tracking-wider opacity-60">
                    {birthYear}
                    {` — ${deathYear}`}
                  </span>
                )}
                <span className="mt-3 block text-xs leading-relaxed text-[#514438]">
                  {description}
                </span>
              </span>
              <span className="flex min-w-0 flex-col items-end pl-3">
                <span className="relative block h-[80px] w-[70px] shrink-0">
                  <Image
                    src={stamp}
                    alt=""
                    fill
                    sizes="70px"
                    className="object-contain"
                    draggable={false}
                  />
                  <svg
                    viewBox="0 0 120 70"
                    aria-hidden="true"
                    className="pointer-events-none absolute
                      -left-10 -bottom-10 w-[110px] -rotate-12
                      opacity-50 mix-blend-multiply"
                  >
                    <g fill="none" stroke="#ea0f0f" strokeWidth="1">
                      <circle cx="32" cy="35" r="29" />
                      <circle cx="32" cy="35" r="25" />
                    </g>
                    <g fill="#ea0f0f" textAnchor="middle" fontFamily="serif">
                      <text x="32" y="25" fontSize="8" letterSpacing="2">
                        COOL
                      </text>
                      <text x="32" y="38" fontSize="12" letterSpacing="1">
                        CAT
                      </text>
                      <text x="32" y="55" fontSize="12" letterSpacing="1">
                        🐾
                      </text>
                    </g>
                  </svg>
                </span>
                <span
                  className="mt-auto mb-1 flex
                  w-full flex-col gap-3 pt-3"
                >
                  {Array.from({ length: 4 }, (_, index) => (
                    <span
                      key={index}
                      className="block w-full border-b border-[#c4b9a5]"
                    />
                  ))}
                </span>
              </span>
            </span>
          </span>
        </span>
      </span>
    </button>
  );
};
