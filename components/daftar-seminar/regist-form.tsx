"use client";

import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PesertaSchema } from "@/validations/peserta";
import { createRegistration } from "@/servers/register-action";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useState } from "react";

const UNIVERSITAS_OPTIONS = ["Universitas Al-Khairiyah", "Lainnya"];

export function RegistForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const form = useForm<z.infer<typeof PesertaSchema>>({
    resolver: zodResolver(PesertaSchema),
    defaultValues: {
      tipePeserta: "mahasiswa",
      jenisKehadiran: "offline",
      nim: "",
      email: "",
      nama: "",
      universitas: "",
      universitasLainnya: "",
      fakultas: "",
      prodi: "",
      bidang: "",
      kota: "",
    },
  });

  const TIPE_PESERTA = [
    { value: "mahasiswa", label: "Mahasiswa" },
    { value: "umkm", label: "UMKM" },
  ];

  const JENIS_KEHADIRAN = [
    { value: "offline", label: "Offline" },
    { value: "online", label: "Online" },
  ];

  const faculties = [
    {
      id: "feb",
      nama: "Fakultas Ekonomi Bisnis",
      prodi: [
        { id: "akuntansi", nama: "Akuntansi" },
        { id: "manajemen", nama: "Manajemen" },
        { id: "bisnis-digital", nama: "Bisnis Digital" },
      ],
    },
    {
      id: "fik",
      nama: "Fakultas Ilmu Komputer",
      prodi: [
        { id: "teknik-informatika", nama: "Teknik Informatika" },
        { id: "manajemen-informatika", nama: "Manajemen Informatika" },
        { id: "cyber-security", nama: "Cyber Security" },
      ],
    },
    {
      id: "ft",
      nama: "Fakultas Teknik",
      prodi: [
        { id: "teknik-industri", nama: "Teknik Industri" },
        { id: "teknik-kimia", nama: "Teknik Kimia" },
      ],
    },
    {
      id: "fai",
      nama: "Fakultas Agama Islam",
      prodi: [
        { id: "hki", nama: "Hukum Keluarga Islam" },
        { id: "tadris-bahasa-inggris", nama: "Tadris Bahasa Inggris" },
      ],
    },
  ];

  const tipePeserta = form.watch("tipePeserta");
  const universitasValue = form.watch("universitas");
  const facultiesValue = form.watch("fakultas");
  const isUmkm = tipePeserta === "umkm";
  const isUniversitasLainnya = universitasValue === "Lainnya";
  const selectedFaculty = faculties.find((f) => f.nama === facultiesValue);
  const programStudi = selectedFaculty?.prodi ?? [];

  const onSubmit = async (data: z.infer<typeof PesertaSchema>) => {
    setIsLoading(true);
    const result = await createRegistration(data);
    if (result.success) {
      toast.success("Berhasil Mendaftar");
      form.reset({
        tipePeserta: "mahasiswa",
        jenisKehadiran: "offline",
        nim: "",
        email: "",
        nama: "",
        universitas: "",
        universitasLainnya: "",
        fakultas: "",
        prodi: "",
        bidang: "",
        kota: "",
      });
      router.push("/daftar-seminar/berhasil");
    } else {
      toast.error(result.message);
    }
    setIsLoading(false);
  };

  return (
    <form
      className={cn("flex flex-col gap-6", className)}
      {...props}
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Pendaftaran SEMTIK 2026</h1>
          <p className="text-sm text-balance text-muted-foreground">
            Silakan isi form di bawah ini untuk mendaftarkan diri sebagai
            peserta SEMTIK 2026
          </p>
        </div>
        <Controller
          control={form.control}
          name="tipePeserta"
          render={({ field, fieldState }) => (
            <Field>
              <FieldLabel htmlFor="tipePeserta">Tipe Peserta</FieldLabel>
              <Select
                items={TIPE_PESERTA}
                value={field.value}
                onValueChange={(value) => {
                  field.onChange(value);
                  form.setValue("nim", "");
                  form.setValue("universitas", "");
                  form.setValue("universitasLainnya", "");
                  form.setValue("fakultas", "");
                  form.setValue("prodi", "");
                  form.setValue("bidang", "");
                  form.setValue("kota", "");
                }}
              >
                <SelectTrigger
                  disabled={isLoading}
                  id="tipePeserta"
                  aria-invalid={fieldState.invalid}
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {TIPE_PESERTA.map((item, idx) => (
                    <SelectItem key={idx} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FieldDescription>
                Pilih jenis peserta yang sesuai dengan Anda
              </FieldDescription>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          control={form.control}
          name="jenisKehadiran"
          render={({ field, fieldState }) => (
            <Field>
              <FieldLabel htmlFor="jenisKehadiran">Jenis Kehadiran</FieldLabel>
              <Select
                items={JENIS_KEHADIRAN}
                value={field.value}
                onValueChange={field.onChange}
              >
                <SelectTrigger
                  disabled={isLoading}
                  id="jenisKehadiran"
                  aria-invalid={fieldState.invalid}
                >
                  <SelectValue placeholder="Pilih Jenis Kehadiran" />
                </SelectTrigger>
                <SelectContent>
                  {JENIS_KEHADIRAN.map((item, idx) => (
                    <SelectItem key={idx} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FieldDescription>
                Pilih jenis kehadiran yang Anda inginkan (Offline atau Online)
              </FieldDescription>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          control={form.control}
          name="email"
          render={({ field, fieldState }) => (
            <Field>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <Input
                {...field}
                id="email"
                type="email"
                disabled={isLoading}
                placeholder="Contoh: seseorang@email.com"
                className="bg-background"
                aria-invalid={fieldState.invalid}
              />
              <FieldDescription>
                Masukkan email aktif yang akan digunakan untuk menghubungi Anda
              </FieldDescription>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          control={form.control}
          name="nama"
          render={({ field, fieldState }) => (
            <Field>
              <FieldLabel htmlFor="nama">Nama</FieldLabel>
              <Input
                {...field}
                id="nama"
                type="text"
                disabled={isLoading}
                placeholder="Contoh: Syafiq Sumba Samba"
                className="bg-background"
                aria-invalid={fieldState.invalid}
              />
              <FieldDescription>Masukkan Nama Lengkap</FieldDescription>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {isUmkm ? (
          <>
            <Controller
              control={form.control}
              name="bidang"
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel htmlFor="bidang">Bergerak di Bidang</FieldLabel>
                  <Input
                    {...field}
                    id="bidang"
                    type="text"
                    disabled={isLoading}
                    placeholder="Contoh: Kuliner"
                    className="bg-background"
                    aria-invalid={fieldState.invalid}
                  />
                  <FieldDescription>
                    Masukkan bidang usaha UMKM Anda
                  </FieldDescription>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              control={form.control}
              name="kota"
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel htmlFor="kota">Kota</FieldLabel>
                  <Input
                    {...field}
                    id="kota"
                    type="text"
                    disabled={isLoading}
                    placeholder="Contoh: Cilegon"
                    className="bg-background"
                    aria-invalid={fieldState.invalid}
                  />
                  <FieldDescription>
                    Masukkan kota asal UMKM Anda
                  </FieldDescription>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </>
        ) : (
          <>
            <Controller
              name="nim"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel htmlFor="nim">
                    NIM (Nomor Induk Mahasiswa)
                  </FieldLabel>
                  <Input
                    {...field}
                    id="nim"
                    type="number"
                    disabled={isLoading}
                    placeholder="Contoh: 240400123"
                    onWheel={(e) => e.currentTarget.blur()}
                    className="bg-background"
                    aria-invalid={fieldState.invalid}
                  />
                  <FieldDescription>
                    Masukkan NIM yang sesuai dengan Kartu Tanda Mahasiswa
                  </FieldDescription>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              control={form.control}
              name="universitas"
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel htmlFor="universitas">Universitas</FieldLabel>
                  <Select
                    value={field.value}
                    onValueChange={(value) => {
                      field.onChange(value);
                      form.setValue("universitasLainnya", "");
                      form.setValue("fakultas", "");
                      form.setValue("prodi", "");
                    }}
                  >
                    <SelectTrigger
                      disabled={isLoading}
                      id="universitas"
                      aria-invalid={fieldState.invalid}
                    >
                      <SelectValue placeholder="Pilih Universitas" />
                    </SelectTrigger>
                    <SelectContent>
                      {UNIVERSITAS_OPTIONS.map((u) => (
                        <SelectItem key={u} value={u}>
                          {u}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FieldDescription>
                    Pilih universitas atau pilih &quot;Lainnya&quot; untuk
                    mengisi manual
                  </FieldDescription>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            {isUniversitasLainnya && (
              <Controller
                control={form.control}
                name="universitasLainnya"
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel htmlFor="universitasLainnya">
                      Nama Universitas
                    </FieldLabel>
                    <Input
                      {...field}
                      id="universitasLainnya"
                      type="text"
                      disabled={isLoading}
                      placeholder="Contoh: Universitas Indonesia"
                      className="bg-background"
                      aria-invalid={fieldState.invalid}
                    />
                    <FieldDescription>
                      Masukkan nama universitas Anda
                    </FieldDescription>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            )}

            <Controller
              control={form.control}
              name="fakultas"
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel htmlFor="fakultas">Fakultas</FieldLabel>
                  {isUniversitasLainnya ? (
                    <Input
                      {...field}
                      id="fakultas"
                      type="text"
                      disabled={isLoading}
                      placeholder="Contoh: Fakultas Teknik"
                      className="bg-background"
                      aria-invalid={fieldState.invalid}
                    />
                  ) : (
                    <Select
                      value={field.value}
                      onValueChange={(value) => {
                        field.onChange(value);
                        form.setValue("prodi", "");
                      }}
                    >
                      <SelectTrigger
                        disabled={isLoading}
                        id="fakultas"
                        aria-invalid={fieldState.invalid}
                      >
                        <SelectValue placeholder="Pilih Fakultas" />
                      </SelectTrigger>
                      <SelectContent>
                        {faculties.map((f) => (
                          <SelectItem key={f.id} value={f.nama}>
                            {f.nama}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                  <FieldDescription>
                    Masukkan fakultas sesuai dengan Kartu Tanda Mahasiswa
                  </FieldDescription>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              control={form.control}
              name="prodi"
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel htmlFor="prodi">Prodi</FieldLabel>
                  {isUniversitasLainnya ? (
                    <Input
                      {...field}
                      id="prodi"
                      type="text"
                      disabled={isLoading}
                      placeholder="Contoh: Teknik Informatika"
                      className="bg-background"
                      aria-invalid={fieldState.invalid}
                    />
                  ) : (
                    <Select
                      disabled={!facultiesValue || isLoading}
                      value={field.value}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger
                        id="prodi"
                        disabled={!facultiesValue}
                        aria-invalid={fieldState.invalid}
                      >
                        <SelectValue
                          placeholder={
                            facultiesValue
                              ? "Pilih Prodi"
                              : "Pilih Fakultas Terlebih Dahulu"
                          }
                        />
                      </SelectTrigger>
                      <SelectContent>
                        {programStudi.map((p) => (
                          <SelectItem key={p.id} value={p.nama}>
                            {p.nama}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                  <FieldDescription>
                    Masukkan program studi sesuai dengan Kartu Tanda Mahasiswa
                  </FieldDescription>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </>
        )}

        <Button disabled={isLoading} type="submit">
          {isLoading ? "Mengirim" : "Daftar Sebagai Peserta"}
        </Button>
      </FieldGroup>
    </form>
  );
}
