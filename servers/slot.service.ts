'use server';

import { pesertaMahasiswa, pesertaUmkm } from "@/db/schema";
import { db } from "@/drizzle";
import { count } from "drizzle-orm";

export async function getTotalRegistration(): Promise<number> {
  const [mahasiswa, umkm] = await Promise.all([
    db.select({ count: count() }).from(pesertaMahasiswa),
    db.select({ count: count() }).from(pesertaUmkm),
  ]);

  return (mahasiswa[0]?.count ?? 0) + (umkm[0]?.count ?? 0);
}
