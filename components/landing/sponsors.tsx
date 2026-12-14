"use client";

import Image from "next/image";
import { Heart } from "lucide-react";

interface Sponsor {
  name: string;
  image: string;
  color: string;
  imageBg?: string;
}

const sponsors: Sponsor[] = [
  {
    name: "Bisnison",
    image: "/images/sponsor/bisnison.png",
    color: "hover:bg-[#FFE44D]",
  },
  {
    name: "Polres Cilegon",
    image: "/images/sponsor/polres.png",
    color: "hover:bg-[#55E6A5]",
  },
  {
    name: "Agraphy.id",
    image: "/images/sponsor/agraphy.png",
    color: "hover:bg-[#5B8CFF]",
    imageBg: "bg-black p-3 rounded-none",
  },
  {
    name: "BAZNAS",
    image: "/images/sponsor/baznas.png",
    color: "hover:bg-[#55E6A5]",
  },
  {
    name: "Link Productive",
    image: "/images/sponsor/link-productive.png",
    color: "hover:bg-[#FFE44D]",
  },
  {
    name: "PCM",
    image: "/images/sponsor/pcm.png",
    color: "hover:bg-[#FF6B9D]",
  },
  {
    name: "Universitas Al-Khairiyah",
    image: "/images/sponsor/univ.png",
    color: "hover:bg-[#FF8A3D]",
  },
];

export function Sponsors() {
  return (
    <section className="relative overflow-hidden border-b-4 border-black bg-white py-16 lg:py-20 select-none">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="w-fit border-2 border-black bg-[#55E6A5] px-3 py-1 text-xs font-mono font-bold uppercase tracking-wider text-black shadow-[2px_2px_0px_0px_#000] mb-4 inline-block">
            PARTNERSHIP
          </span>
          <h2 className="text-3xl sm:text-4xl font-black uppercase text-black tracking-tight leading-none mt-2 flex items-center justify-center gap-2">
            SUPPORTED BY{" "}
            <Heart className="size-8 text-[#FF6B9D] fill-[#FF6B9D]" />
          </h2>
          <p className="mt-2 text-sm sm:text-base font-bold text-black/80">
            Kolaborator resmi yang mensponsori dan menyukseskan gelaran SEMTIK
            2026.
          </p>
        </div>

        {/* Sponsors Grid */}
        <div className="flex flex-wrap justify-center gap-6">
          {sponsors.map((sp) => (
            <div
              key={sp.name}
              className={`flex w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)] flex-col items-center justify-center gap-4 border-4 border-black bg-white p-6 text-center shadow-[4px_4px_0px_0px_#000] transition-all duration-150 hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#000] cursor-default ${sp.color}`}
            >
              <div className={`relative h-28 w-full ${sp.imageBg ?? ""}`}>
                <Image
                  src={sp.image}
                  alt={sp.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px"
                  className="object-contain"
                />
              </div>
              <span className="font-mono text-sm sm:text-base font-black uppercase tracking-tight text-black">
                {sp.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
