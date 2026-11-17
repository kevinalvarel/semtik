import {
  boolean,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

export const pesertaMahasiswa = pgTable("peserta_mahasiswa", {
  id: uuid("id").primaryKey().defaultRandom(),

  nim: varchar("nim").notNull().unique(),
  nama: varchar("nama").notNull(),
  email: varchar("email").notNull().unique(),

  jenisKehadiran: varchar("jenis_kehadiran", { length: 20 })
    .default("offline")
    .notNull(),

  universitas: text("universitas").notNull(),
  fakultas: varchar("fakultas").notNull(),
  prodi: varchar("prodi").notNull(),

  qrCode: text("qr_code").notNull().unique(),

  isCheckedIn: boolean("is_checked_in").default(false).notNull(),
  isEmailSent: boolean("is_email_sent").default(false).notNull(),

  emailSentAt: timestamp("email_sent_at", {
    withTimezone: true,
  }),

  checkedInAt: timestamp("checked_in_at", {
    withTimezone: true,
  }),

  createdAt: timestamp("created_at", {
    withTimezone: true,
  })
    .defaultNow()
    .notNull(),

  updatedAt: timestamp("updated_at", {
    withTimezone: true,
  })
    .defaultNow()
    .notNull(),
});

export const pesertaUmkm = pgTable("peserta_umkm", {
  id: uuid("id").primaryKey().defaultRandom(),

  nama: text("nama").notNull(),
  email: text("email").notNull().unique(),

  jenisKehadiran: varchar("jenis_kehadiran", { length: 20 })
    .default("offline")
    .notNull(),

  bidang: text("bidang").notNull(),
  kota: text("kota").notNull(),

  qrCode: text("qr_code").notNull().unique(),

  isCheckedIn: boolean("is_checked_in").default(false).notNull(),

  checkedInAt: timestamp("checked_in_at", {
    withTimezone: true,
  }),

  createdAt: timestamp("created_at", {
    withTimezone: true,
  })
    .defaultNow()
    .notNull(),

  updatedAt: timestamp("updated_at", {
    withTimezone: true,
  })
    .defaultNow()
    .notNull(),
});
