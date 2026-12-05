import { type SanityImageLike } from "@sanity/image-url";
import { defineQuery } from "next-sanity";

const DOKUMENTASI_CARD_FIELDS = `
  _id,
  kategori,
  namaKegiatan,
  tanggalKegiatan,
  fotoCover{
    asset->{_id, url},
    alt,
    crop,
    hotspot
  },
  galeriFoto[]{
    _key,
    asset->{_id, url},
    alt,
    crop,
    hotspot
  },
  galeriVideo[]{
    ...,
    asset->{_id, url, mimeType, originalFilename}
  },
  deskripsi
`;

export const DOKUMENTASI_TERBARU_QUERY = defineQuery(/* groq */ `*[
  _type == "dokumentasiKegiatan"
]|order(tanggalKegiatan desc)[0...3]{
  ${DOKUMENTASI_CARD_FIELDS}
}`);

export const SEMUA_DOKUMENTASI_QUERY = defineQuery(/* groq */ `*[
  _type == "dokumentasiKegiatan"
]|order(tanggalKegiatan desc){
  ${DOKUMENTASI_CARD_FIELDS}
}`);

export const JUMLAH_DOKUMENTASI_QUERY = defineQuery(/* groq */ `count(*[
  _type == "dokumentasiKegiatan"
])`);

export type DokumentasiImage = SanityImageLike & {
  _key?: string;
  alt?: string | null;
};

export type DokumentasiVideo = {
  _key?: string;
  title?: string | null;
  asset?: {
    url?: string | null;
    mimeType?: string | null;
    originalFilename?: string | null;
  } | null;
};

export type DokumentasiCardData = {
  _id: string;
  kategori: string | null;
  namaKegiatan: string;
  tanggalKegiatan: string | null;
  fotoCover: DokumentasiImage | null;
  galeriFoto: DokumentasiImage[] | null;
  galeriVideo: DokumentasiVideo[] | null;
  deskripsi: string | null;
};

export function formatTanggalKegiatan(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  const dateValue = new Date(Date.UTC(year, month - 1, day));

  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(dateValue);
}
