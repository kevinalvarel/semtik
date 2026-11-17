'use server';

import { db } from '@/drizzle';
import { pesertaMahasiswa, pesertaUmkm } from '@/db/schema';
import { PesertaSchema } from '@/validations/peserta';
import { randomUUID } from 'crypto';

export async function createRegistration(payload: PesertaSchema) {
  const isUmkm = payload.tipePeserta === 'umkm';

  const existingEmailMahasiswa = await db.query.pesertaMahasiswa.findFirst({
    where: { email: { eq: payload.email } },
  });

  const existingEmailUmkm = await db.query.pesertaUmkm.findFirst({
    where: { email: { eq: payload.email } },
  });

  const existingNim =
    !isUmkm && payload.nim
      ? await db.query.pesertaMahasiswa.findFirst({
          where: { nim: { eq: payload.nim } },
        })
      : null;

  if (existingNim || existingEmailMahasiswa || existingEmailUmkm) {
    return {
      success: false,
      message: 'Pendaftaran Gagal, NIM atau Email Sudah Terdaftar!',
    };
  }

  const parsed = PesertaSchema.safeParse(payload);

  if (!parsed.success) {
    return {
      success: false,
      message: 'Pendaftaran Gagal, Data Tidak Valid',
      errors: parsed.error.flatten(),
    };
  }

  try {
    const common = {
      nama: parsed.data.nama,
      email: parsed.data.email,
      jenisKehadiran: parsed.data.jenisKehadiran,
      isCheckedIn: false,
      qrCode: randomUUID(),
      createdAt: new Date(),
      checkedInAt: null,
    };

    if (parsed.data.tipePeserta === 'umkm') {
      await db.insert(pesertaUmkm).values({
        ...common,
        bidang: parsed.data.bidang as string,
        kota: parsed.data.kota as string,
      });
    } else {
      const universitas =
        parsed.data.universitas === 'Lainnya'
          ? (parsed.data.universitasLainnya as string)
          : (parsed.data.universitas as string);

      await db.insert(pesertaMahasiswa).values({
        ...common,
        nim: parsed.data.nim as string,
        universitas,
        fakultas: parsed.data.fakultas as string,
        prodi: parsed.data.prodi as string,
      });
    }

    return {
      success: true,
      message: 'Pendaftaran Berhasil!',
    };
  } catch (err) {
    return {
      success: false,
      message: 'Pendaftaran Gagal, Terjadi Kesalahan pada Server',
    };
  }
}
