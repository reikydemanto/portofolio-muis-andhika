import { defineQuery } from "next-sanity";

export const LEGALITAS_RINGKAS_QUERY = defineQuery(/* groq */ `*[
  _type == "legalitasPerusahaan" && aktif == true
]|order(_updatedAt desc)[0]{
  namaBadanUsaha,
  bentukBadanUsaha,
  statusPerpajakan
}`);

export const LEGALITAS_LENGKAP_QUERY = defineQuery(/* groq */ `*[
  _type == "legalitasPerusahaan" && aktif == true
]|order(_updatedAt desc)[0]{
  namaBadanUsaha,
  bentukBadanUsaha,
  alamat,
  nomorAkta,
  tanggalAkta,
  statusPerpajakan,
  informasiSkt,
  deskripsi,
  "dokumen": dokumen[
    disetujuiPublikasi == true &&
    tampilkanPublik == true &&
    defined(file.asset)
  ]{
    _key,
    namaDokumen,
    keterangan,
    jenisDokumen,
    "fileUrl": file.asset->url,
    "mimeType": file.asset->mimeType
  }
}`);

export type LegalitasRingkas = {
  namaBadanUsaha: string | null;
  bentukBadanUsaha: string | null;
  statusPerpajakan: string | null;
};

export type LegalitasDokumen = {
  _key: string;
  namaDokumen: string | null;
  keterangan: string | null;
  jenisDokumen: string | null;
  fileUrl: string | null;
  mimeType: string | null;
};

export type LegalitasPerusahaan = LegalitasRingkas & {
  alamat: string | null;
  nomorAkta: string | null;
  tanggalAkta: string | null;
  informasiSkt: string | null;
  deskripsi: string | null;
  dokumen: LegalitasDokumen[] | null;
};
