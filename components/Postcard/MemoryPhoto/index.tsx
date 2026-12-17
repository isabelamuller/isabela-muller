import Image from "next/image";

interface MemoryPhotoProps {
  image: string;
  caption: string;
  className?: string;
  pinColor?: string;
}

export const MemoryPhoto = ({
  image,
  caption,
  className = "",
  pinColor = "#c92b2b",
}: MemoryPhotoProps) => {
  return (
    <figure
      className={`relative w-[150px] bg-[#faf9f5]
        p-2 pb-3 shadow-[3px_5px_10px_#00000040]
        ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute -top-1 left-1/2 z-10
          size-3 -translate-x-1/2 rounded-full
          pointer-events-none"
        style={{
          background: `radial-gradient(circle at 30% 25%, #ffffff80, ${pinColor} 50%, #00000080)`,
          backgroundColor: pinColor,
          boxShadow: "3px 5px 5px #00000055",
        }}
      />

      <div className="relative aspect-[4/3] w-full">
        <Image
          src={image}
          alt={caption}
          fill
          sizes="150px"
          className="object-cover"
        />
      </div>

      <figcaption className="mt-2 text-center text-xs italic">
        {caption}
      </figcaption>
    </figure>
  );
};
