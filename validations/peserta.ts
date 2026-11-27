import z from "zod";

const requiredMessage = (field: string) => `${field} diperlukan`;

export const PesertaSchema = z
  .object({
    tipePeserta: z.enum(["mahasiswa", "umkm"], "Tipe peserta diperlukan"),
    jenisKehadiran: z.enum(["offline", "online"], "Jenis kehadiran diperlukan"),
    nim: z.string().optional(),
    email: z.email("Email tidak valid").max(50, "Email Terlalu Panjang"),
    nama: z
      .string()
      .min(1, "Nama diperlukan")
      .min(3, "Nama Terlalu Pendek")
      .max(100, "Nama Terlalu Panjang"),
    universitas: z.string().optional(),
    universitasLainnya: z.string().optional(),
    fakultas: z.string().optional(),
    prodi: z.string().optional(),
    bidang: z.string().optional(),
    kota: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.tipePeserta === "mahasiswa") {
      if (!data.nim || data.nim.trim().length < 3) {
        ctx.addIssue({
          code: "custom",
          path: ["nim"],
          message: requiredMessage("NIM"),
        });
      } else if (data.nim.trim().length > 20) {
        ctx.addIssue({
          code: "custom",
          path: ["nim"],
          message: "NIM Terlalu Panjang",
        });
      }

      if (!data.universitas?.trim()) {
        ctx.addIssue({
          code: "custom",
          path: ["universitas"],
          message: requiredMessage("Universitas"),
        });
      } else if (
        data.universitas === "Lainnya" &&
        !data.universitasLainnya?.trim()
      ) {
        ctx.addIssue({
          code: "custom",
          path: ["universitasLainnya"],
          message: requiredMessage("Nama universitas"),
        });
      }

      if (!data.fakultas?.trim()) {
        ctx.addIssue({
          code: "custom",
          path: ["fakultas"],
          message: requiredMessage("Fakultas"),
        });
      }

      if (!data.prodi?.trim()) {
        ctx.addIssue({
          code: "custom",
          path: ["prodi"],
          message: requiredMessage("Prodi"),
        });
      }
    } else {
      if (!data.bidang?.trim()) {
        ctx.addIssue({
          code: "custom",
          path: ["bidang"],
          message: requiredMessage("Bidang"),
        });
      }

      if (!data.kota?.trim()) {
        ctx.addIssue({
          code: "custom",
          path: ["kota"],
          message: requiredMessage("Kota"),
        });
      }
    }
  });

export type PesertaSchema = z.infer<typeof PesertaSchema>;
