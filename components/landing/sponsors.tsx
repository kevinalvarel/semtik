"use client";

import Image from "next/image";
import { Heart } from "lucide-react";

interface Sponsor {
  name: string;
  image: string;
  color: string;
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
        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
          {sponsors.map((sp) => (
            <div
              key={sp.name}
              className={`flex flex-col items-center justify-center gap-4 border-4 border-black bg-white p-6 sm:p-8 text-center shadow-[4px_4px_0px_0px_#000] transition-all duration-150 hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#000] cursor-default ${sp.color}`}
            >
              <div className="relative h-28 w-full sm:h-32">
                <Image
                  src={sp.image}
                  alt={sp.name}
                  fill
                  sizes="(max-width: 640px) 100vw, 320px"
                  className="object-contain"
                />
              </div>
              <span className="font-mono text-base sm:text-lg font-black uppercase tracking-tight text-black">
                {sp.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
