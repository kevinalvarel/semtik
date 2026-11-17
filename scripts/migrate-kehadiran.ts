import { db } from "../drizzle/index";
import { sql } from "drizzle-orm";

async function main() {
  console.log("Adding jenis_kehadiran column to peserta_mahasiswa and peserta_umkm...");

  await db.execute(sql`
    ALTER TABLE "peserta_mahasiswa"
    ADD COLUMN IF NOT EXISTS "jenis_kehadiran" varchar(20) DEFAULT 'offline' NOT NULL;
  `);

  await db.execute(sql`
    ALTER TABLE "peserta_umkm"
    ADD COLUMN IF NOT EXISTS "jenis_kehadiran" varchar(20) DEFAULT 'offline' NOT NULL;
  `);

  console.log("Updating existing records to have jenis_kehadiran = 'offline'...");

  const updateMahasiswa = await db.execute(sql`
    UPDATE "peserta_mahasiswa"
    SET "jenis_kehadiran" = 'offline'
    WHERE "jenis_kehadiran" IS NULL OR "jenis_kehadiran" = '';
  `);

  const updateUmkm = await db.execute(sql`
    UPDATE "peserta_umkm"
    SET "jenis_kehadiran" = 'offline'
    WHERE "jenis_kehadiran" IS NULL OR "jenis_kehadiran" = '';
  `);

  console.log("Verification:");
  const sampleM = await db.execute(sql`
    SELECT id, nama, email, jenis_kehadiran FROM "peserta_mahasiswa" LIMIT 3;
  `);
  console.log("Sample peserta_mahasiswa:", sampleM.rows);

  const sampleU = await db.execute(sql`
    SELECT id, nama, email, jenis_kehadiran FROM "peserta_umkm" LIMIT 3;
  `);
  console.log("Sample peserta_umkm:", sampleU.rows);

  const counts = await db.execute(sql`
    SELECT jenis_kehadiran, count(*) FROM "peserta_mahasiswa" GROUP BY jenis_kehadiran;
  `);
  console.log("Counts peserta_mahasiswa:", counts.rows);

  console.log("Migration and update completed successfully!");
}

main().catch((err) => {
  console.error("Migration error:", err);
  process.exit(1);
});

