import { defineQuery } from "next-sanity";

export const LEGALITAS_HOMEPAGE_QUERY = defineQuery(/* groq */ `*[
  _type == "legalitasPerusahaan" && aktif == true
]|order(_updatedAt desc)[0]{
  namaBadanUsaha,
  bentukBadanUsaha,
  nomorAkta,
  tanggalAkta,
  namaNotaris,
  kedudukanNotaris,
  domisiliPerusahaan,
  jenisWajibPajak,
  statusPerpajakan,
  tanggalTerdaftar
}`);

export type LegalitasPerusahaan = {
  namaBadanUsaha: string | null;
  bentukBadanUsaha: string | null;
  nomorAkta: string | null;
  tanggalAkta: string | null;
  namaNotaris: string | null;
  kedudukanNotaris: string | null;
  domisiliPerusahaan: string | null;
  jenisWajibPajak: string | null;
  statusPerpajakan: string | null;
  tanggalTerdaftar: string | null;
};
