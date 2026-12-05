import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { isImageWithAsset } from "@sanity/image-url";
import { defineQuery } from "next-sanity";
import { notFound } from "next/navigation";
import PhotoGallery, { type GalleryPhoto } from "../../components/PhotoGallery";
import { client } from "../../sanity/client";
import { urlForSanityImage } from "../../sanity/image";
import {
  formatTanggalKegiatan,
  type DokumentasiImage,
  type DokumentasiVideo,
} from "../../sanity/dokumentasi";

const DOKUMENTASI_IDS_QUERY = defineQuery(/* groq */ `*[
  _type == "dokumentasiKegiatan"
]._id`);

const DOKUMENTASI_BY_ID_QUERY = defineQuery(/* groq */ `*[
  _type == "dokumentasiKegiatan"
  && _id == $id
][0]{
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
  deskripsi,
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
  }
}`);

type DokumentasiKegiatan = {
  _id: string;
  kategori: string | null;
  namaKegiatan: string;
  tanggalKegiatan: string | null;
  fotoCover: DokumentasiImage | null;
  deskripsi: string | null;
  galeriFoto: DokumentasiImage[] | null;
  galeriVideo: DokumentasiVideo[] | null;
};

async function getDokumentasi(id: string) {
  return client.fetch<DokumentasiKegiatan | null>(DOKUMENTASI_BY_ID_QUERY, { id });
}

export const dynamicParams = false;

export async function generateStaticParams() {
  const ids = await client.fetch<string[]>(DOKUMENTASI_IDS_QUERY);
  return ids.map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const activity = await getDokumentasi(id);

  if (!activity) {
    return { title: "Dokumentasi kegiatan | Muis Andhika" };
  }

  return {
    title: `${activity.namaKegiatan} | Muis Andhika`,
    description: activity.deskripsi ?? `Dokumentasi kegiatan ${activity.namaKegiatan}.`,
  };
}

export default async function DokumentasiDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const activity = await getDokumentasi(id);

  if (!activity) notFound();

  const coverUrl =
    activity.fotoCover && isImageWithAsset(activity.fotoCover)
      ? urlForSanityImage(activity.fotoCover).width(1800).height(1100).fit("crop").url()
      : null;

  const photos: GalleryPhoto[] = (activity.galeriFoto ?? []).flatMap((photo, index) => {
    if (!photo || !isImageWithAsset(photo)) return [];

    return [
      {
        key: photo._key ?? `${activity._id}-photo-${index}`,
        src: urlForSanityImage(photo).width(1200).height(900).fit("crop").url(),
        alt: photo.alt || `${activity.namaKegiatan} — foto ${index + 1}`,
      },
    ];
  });

  const videos = (activity.galeriVideo ?? []).flatMap((video, index) => {
    if (!video.asset?.url) return [];

    return [
      {
        key: video._key ?? `${activity._id}-video-${index}`,
        src: video.asset.url,
        type: video.asset.mimeType ?? undefined,
        title: video.title || video.asset.originalFilename || `Video kegiatan ${index + 1}`,
      },
    ];
  });

  return (
    <main className="documentation-page">
      <div className="container documentation-container">
        <nav className="documentation-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Beranda</Link>
          <span aria-hidden="true">/</span>
          <Link href="/#kegiatan">Dokumentasi</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{activity.namaKegiatan}</span>
        </nav>

        <Link className="documentation-back" href="/dokumentasi">
          <span aria-hidden="true">←</span> Kembali ke dokumentasi
        </Link>

        <article className="documentation-article">
          <header className="documentation-header">
            <div className="documentation-meta">
              {activity.kategori && (
                <span className="documentation-category">{activity.kategori}</span>
              )}
              {activity.tanggalKegiatan && (
                <time dateTime={activity.tanggalKegiatan}>
                  {formatTanggalKegiatan(activity.tanggalKegiatan)}
                </time>
              )}
              {!activity.tanggalKegiatan && (
                <span className="documentation-date-missing">Tanggal kegiatan belum tersedia</span>
              )}
            </div>
            <h1>{activity.namaKegiatan}</h1>
            {activity.deskripsi && <p className="documentation-description">{activity.deskripsi}</p>}
          </header>

          {coverUrl ? (
            <div className="documentation-cover">
              <Image
                src={coverUrl}
                alt={activity.fotoCover?.alt || activity.namaKegiatan}
                fill
                sizes="(max-width: 900px) 100vw, 1140px"
                preload
              />
            </div>
          ) : (
            <div className="documentation-cover-empty">Foto kegiatan belum tersedia</div>
          )}

          {photos.length > 0 && (
            <section className="documentation-section" aria-labelledby="photo-gallery-title">
              <div className="documentation-section-heading">
                <span className="eyebrow">Dokumentasi</span>
                <h2 id="photo-gallery-title">Galeri Foto</h2>
              </div>
              <PhotoGallery photos={photos} />
            </section>
          )}

          {videos.length > 0 && (
            <section className="documentation-section" aria-labelledby="video-gallery-title">
              <div className="documentation-section-heading">
                <span className="eyebrow">Dokumentasi</span>
                <h2 id="video-gallery-title">Galeri Video</h2>
              </div>
              <div className="documentation-video-grid">
                {videos.map((video) => (
                  <figure className="documentation-video" key={video.key}>
                    <video controls preload="metadata">
                      <source src={video.src} type={video.type} />
                      Browser Anda tidak mendukung pemutaran video.
                    </video>
                    <figcaption>{video.title}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}
        </article>
      </div>
    </main>
  );
}
