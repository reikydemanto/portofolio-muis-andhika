import Image from "next/image";
import Link from "next/link";
import { isImageWithAsset } from "@sanity/image-url";
import {
  formatTanggalKegiatan,
  type DokumentasiCardData,
} from "../sanity/dokumentasi";
import { urlForSanityImage } from "../sanity/image";

export default function DocumentationCard({
  activity,
}: {
  activity: DokumentasiCardData;
}) {
  const imageUrl =
    activity.fotoCover && isImageWithAsset(activity.fotoCover)
      ? urlForSanityImage(activity.fotoCover).width(900).height(560).fit("crop").url()
      : null;

  return (
    <Link
      className="activity-card"
      href={`/dokumentasi/${encodeURIComponent(activity._id)}`}
      aria-label={`Lihat dokumentasi: ${activity.namaKegiatan}`}
    >
      {imageUrl ? (
        <Image
          src={imageUrl}
          alt={activity.fotoCover?.alt || activity.namaKegiatan}
          width={900}
          height={560}
          sizes="(max-width: 640px) 100vw, (max-width: 850px) 50vw, 33vw"
        />
      ) : (
        <div className="activity-image-empty" aria-hidden="true">
          Foto belum tersedia
        </div>
      )}
      <div className="activity-content">
        <div className="activity-meta">
          {activity.kategori && <span>{activity.kategori}</span>}
          {activity.tanggalKegiatan && (
            <time dateTime={activity.tanggalKegiatan}>
              {formatTanggalKegiatan(activity.tanggalKegiatan)}
            </time>
          )}
          {!activity.tanggalKegiatan && (
            <span className="activity-date-missing">Tanggal kegiatan belum tersedia</span>
          )}
        </div>
        <h3>{activity.namaKegiatan}</h3>
        {activity.deskripsi && <p>{activity.deskripsi}</p>}
      </div>
    </Link>
  );
}
