import { defineQuery } from "next-sanity";

export const LEGALITAS_RINGKAS_QUERY = defineQuery(/* groq */ `*[
  _type == "legalitasPerusahaan" && aktif == true
]|order(_updatedAt desc)[0]{
  namaBadanUsaha,
  bentukBadanUsaha,
  jenisWajibPajak,
  statusPerpajakan
}`);

export const LEGALITAS_LENGKAP_QUERY = defineQuery(/* groq */ `*[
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

export type LegalitasRingkas = {
  namaBadanUsaha: string | null;
  bentukBadanUsaha: string | null;
  jenisWajibPajak: string | null;
  statusPerpajakan: string | null;
};

export type LegalitasPerusahaan = LegalitasRingkas & {
  nomorAkta: string | null;
  tanggalAkta: string | null;
  namaNotaris: string | null;
  kedudukanNotaris: string | null;
  domisiliPerusahaan: string | null;
  tanggalTerdaftar: string | null;
};
