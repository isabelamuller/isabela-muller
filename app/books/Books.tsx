"use client";

import { BottomMenu } from "@/components/BottomMenu";
import Image from "next/image";
import { useRef, useState } from "react";
import { books } from "./data";
import { BackButton } from "@/components/Back";
import { BookRating } from "@/components/BookRating";
import { useTickSound } from "@/utils/useSound";

export default function Books() {
  const [hoveredBook, setHoveredBook] = useState<number | null>(null);
  const [selectedBook, setSelectedBook] = useState<number | null>(null);

  const hoveredBookRef = useRef<number | null>(null);
  const lastPointerPosition = useRef<{ x: number; y: number } | null>(null);

  const playTick = useTickSound();

  const handleBookHover = (index: number) => {
    if (hoveredBookRef.current === index) return;

    hoveredBookRef.current = index;
    setHoveredBook(index);
    playTick();
  };

  const handleShelfPointerMove = (
    event: React.PointerEvent<HTMLDivElement>,
  ) => {
    if (event.pointerType !== "mouse") return;

    const { clientX, clientY } = event;

    if (
      lastPointerPosition.current?.x === clientX &&
      lastPointerPosition.current?.y === clientY
    ) {
      return;
    }

    lastPointerPosition.current = {
      x: clientX,
      y: clientY,
    };

    const target = event.target;

    if (!(target instanceof Element)) return;

    const book = target.closest<HTMLElement>("[data-book-index]");

    if (!book) return;

    const index = Number(book.dataset.bookIndex);

    handleBookHover(index);
  };

  const handleShelfPointerLeave = () => {
    hoveredBookRef.current = null;
    lastPointerPosition.current = null;

    setHoveredBook(null);
  };

  const handleMobileBookClick = (index: number) => {
    setSelectedBook((current) => (current === index ? null : index));
    playTick();
  };

  const selected = selectedBook !== null ? books[selectedBook] : null;

  return (
    <main className="relative min-h-dvh overflow-hidden bg-[#faf9f5] font-quicksand text-base">
      <section className="mx-auto flex min-h-dvh w-full max-w-[700px] flex-col px-6 pb-20 pt-6 md:h-[calc(100dvh-120px)] md:max-h-[720px] md:pt-20">
        <header className="mb-8">
          <h1 className="font-plinko text-[30px]">bookshelf</h1>
          <span>
            all of the books I've read in 2026 so far! hover/click to see more
            info and my reviews.
          </span>
        </header>
        <div className="md:hidden">
          <div className="overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="flex w-max items-end gap-2">
              {books.map((book, index) => {
                const isSelected = selectedBook === index;
                return (
                  <button
                    key={book.title}
                    type="button"
                    onClick={() => handleMobileBookClick(index)}
                    className={`flex shrink-0 cursor-pointer items-end transition-opacity duration-200 ${
                      selectedBook !== null && !isSelected ? "opacity-40" : ""
                    }`}
                  >
                    <Image
                      src={book.image}
                      width={100}
                      height={100}
                      alt={book.title}
                      loading={index < 4 ? "eager" : "lazy"}
                      className="h-[230px] w-auto object-contain"
                    />
                  </button>
                );
              })}
            </div>
          </div>
          {selected && (
            <div className="pt-5">
              <div className="flex items-start justify-between gap-4">
                <span className="text-[11px] uppercase tracking-[0.15em]">
                  {selected.year}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedBook(null)}
                  className="cursor-pointer text-sm"
                >
                  ×
                </button>
              </div>
              <div className="mt-3">
                <h2 className="text-[20px] leading-[0.95]">{selected.title}</h2>
                <p className="mt-2 text-sm">{selected.author}</p>
                {selected.stars !== undefined && (
                  <BookRating rating={selected.stars} />
                )}
              </div>
              {selected.review && (
                <p className="mt-5 border-t border-black pt-3 text-sm leading-relaxed">
                  {selected.review}
                </p>
              )}
            </div>
          )}
        </div>
        <div
          className="relative left-1/2 hidden w-[calc(100vw-3rem)] max-w-[1200px] -translate-x-1/2 md:block"
          onPointerMove={handleShelfPointerMove}
          onPointerLeave={handleShelfPointerLeave}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              handleShelfPointerLeave();
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              handleShelfPointerLeave();
            }
          }}
        >
          <div className="overflow-x-auto overflow-y-hidden pb-2">
            <div className="mx-auto flex w-max items-end gap-1">
              {books.map((book, index) => {
                const isHovered = hoveredBook === index;
                return (
                  <div key={book.title} className="flex shrink-0 items-stretch">
                    <button
                      type="button"
                      data-book-index={index}
                      aria-expanded={isHovered}
                      aria-controls={`book-review-${index}`}
                      onFocus={() => handleBookHover(index)}
                      onClick={() => handleBookHover(index)}
                      className="relative flex shrink-0 cursor-pointer items-end"
                    >
                      <Image
                        src={book.image}
                        width={100}
                        height={100}
                        alt={book.title}
                        loading="eager"
                        draggable={false}
                        className="block w-auto select-none"
                        style={{
                          height: `clamp(280px, calc(100dvh - 300px), ${book.height}px)`,
                        }}
                      />
                    </button>
                    <div
                      aria-hidden={!isHovered}
                      className={`relative shrink-0 overflow-hidden transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                        isHovered ? "w-[280px]" : "w-0"
                      }`}
                    >
                      <div
                        id={`book-review-${index}`}
                        className={`absolute inset-y-0 left-2 flex w-[270px] flex-col overflow-hidden bg-[#fcfaf2] p-4 transition-opacity duration-300 motion-reduce:transition-none ${
                          isHovered ? "opacity-100" : "opacity-0"
                        }`}
                      >
                        <div className="shrink-0">
                          <span className="text-[11px] uppercase tracking-[0.15em]">
                            {book.year}
                          </span>
                          <div className="mt-2">
                            <h2 className="font-quicksand text-[20px] leading-[0.95]">
                              {book.title}
                            </h2>
                            <p className="my-2 text-sm">{book.author}</p>
                          </div>
                        </div>
                        {book.review && (
                          <div className="min-h-0 flex-1 overflow-y-auto">
                            <p className="text-sm leading-relaxed">
                              {book.review}
                            </p>
                          </div>
                        )}
                        {book.stars !== undefined && (
                          <div className="shrink-0">
                            <BookRating rating={book.stars} />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <BackButton />
      </section>
      <BottomMenu />
    </main>
  );
}
