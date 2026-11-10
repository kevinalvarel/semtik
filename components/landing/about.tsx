"use client";

import {
  Rocket,
  GraduationCap,
  Gift,
  Handshake,
  ArrowUpRight,
} from "lucide-react";

export function About() {
  const tujuanKegiatan = [
    {
      title: "Mengakselerasi Digitalisasi UMKM",
      description:
        "Memberikan pemahaman praktis dan solusi teknologi siap pakai (ekosistem SaaS & AI dari BisnisOn) bagi pelaku usaha mikro, kecil, dan menengah di Kota Cilegon agar efisien dan berdaya saing tinggi.",
      color: "bg-[#5B8CFF]",
      icon: Rocket,
    },
    {
      title: "Implementasi Luaran Akademik",
      description:
        "Memenuhi luaran (output) praktikal mata kuliah Technopreneurship Fakultas Ilmu Komputer Universitas Al-Khairiyah dalam melatih kapabilitas mahasiswa mengelola dan mengeksekusi proyek berbasis teknologi.",
      color: "bg-[#55E6A5]",
      icon: GraduationCap,
    },
    {
      title: "Pemberdayaan Modal Digital",
      description:
        "Menyediakan bantuan nyata berupa hibah modal teknologi (voucher pembuatan website toko online siap pakai) bagi pelaku usaha dan mahasiswa terpilih.",
      color: "bg-[#FFE44D]",
      icon: Gift,
    },
    {
      title: "Membangun Ekosistem Kolaboratif",
      description:
        "Memfasilitasi sinergi strategis antara perguruan tinggi, dunia industri (PT BisnisOn Digital Solutions), dan pelaku ekonomi lokal.",
      color: "bg-[#FF8A3D]",
      icon: Handshake,
    },
  ];

  return (
    <section
      id="tentang"
      className="relative overflow-hidden border-b-4 border-black bg-white py-16 lg:py-24 select-none"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Summary */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            {/* Tag */}
            <span className="w-fit border-2 border-black bg-[#FF6B9D] px-3 py-1 text-xs font-mono font-bold uppercase tracking-wider text-black shadow-[2px_2px_0px_0px_#000] mb-6">
              SEKILAS SEMINAR
            </span>

            {/* Title */}
            <h2 className="text-4xl sm:text-5xl font-black uppercase text-black tracking-tight leading-none">
              TENTANG SEMTIK
            </h2>

            {/* Description */}
            <div className="mt-8 space-y-6 text-base sm:text-lg font-medium text-black leading-relaxed">
              <p>
                <strong>
                  SEMTIK (Seminar Nasional Teknik Informatika) 2026: Go Digital Forum
                </strong>{" "}
                hadir sebagai ruang strategis untuk menjembatani inovasi teknologi dengan
                kebutuhan nyata dunia usaha. Menggabungkan perspektif akademisi dan praktisi industri,
                SEMTIK menjadi wadah akselerasi transformasi digital di Kota Cilegon dan sekitarnya.
              </p>

              <p className="border-l-4 border-black pl-4 bg-gray-50 py-2 pr-2">
                Sebagai implementasi luaran praktikal mata kuliah Technopreneurship Fakultas
                Ilmu Komputer Universitas Al-Khairiyah yang berkolaborasi dengan PT BisnisOn Digital Solutions,
                acara ini memadukan literasi digital, adopsi teknologi terapan, dan bantuan modal nyata.
              </p>

              <p>
                Melalui forum ini, peserta diajak untuk memperluas wawasan praktis,
                memanfaatkan ekosistem SaaS & AI siap pakai, serta membangun jejaring
                strategis guna menumbuhkan daya saing generasi muda dan pelaku UMKM lokal.
              </p>
            </div>

            {/* Bottom mini-banner */}
            <div className="mt-8 border-4 border-black bg-[#FFE44D] p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden group">
              <div className="absolute top-2 right-2 text-black transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="size-5" />
              </div>
              <p className="font-mono text-xs font-bold text-black uppercase">
                Tema SEMTIK 2026
              </p>
              <p className="text-base sm:text-lg font-black text-black mt-1">
                &ldquo;Solusi Go Digital Buat UMKM & Mahasiswa via BisnisOn:
                Siap Survive & Kompetitif In This Economy&rdquo;
              </p>
            </div>
          </div>

          {/* Right Column: Tujuan Kegiatan */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="border-4 border-black bg-white p-5 sm:p-6 shadow-[4px_4px_0px_0px_#000]">
              <span className="w-fit border-2 border-black bg-neo-yellow px-3 py-1 text-xs font-mono font-bold uppercase tracking-wider text-black shadow-[2px_2px_0px_0px_#000] inline-block mb-3">
                TUJUAN KEGIATAN
              </span>
              <p className="text-base sm:text-lg font-bold text-black leading-snug">
                Kegiatan <strong>SEMTIK 2026: Go Digital Forum</strong> ini diselenggarakan dengan tujuan untuk:
              </p>
            </div>

            {tujuanKegiatan.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className={`neo-card-interactive ${item.color} flex flex-col sm:flex-row items-start gap-4 p-6 sm:p-8 cursor-default`}
                >
                  {/* Icon Block */}
                  <div className="bg-white border-2 border-black p-3 shadow-[2px_2px_0px_0px_#000] shrink-0">
                    <Icon className="size-6 text-black" />
                  </div>

                  {/* Text Content */}
                  <div>
                    <h3 className="text-xl sm:text-2xl font-black text-black uppercase tracking-tight">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base font-bold text-black/90 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
