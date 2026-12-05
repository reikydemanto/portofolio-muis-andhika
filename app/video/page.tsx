import Link from "next/link";
import type { Metadata } from "next";
import YouTubeVideoCard from "../components/YouTubeVideoCard";
import { client } from "../sanity/client";
import { formatTanggalKegiatan } from "../sanity/dokumentasi";
import { ALL_VIDEOS_QUERY, type VideoYouTube } from "../sanity/videos";

export const metadata: Metadata = {
  title: "Video | Muis Andhika",
  description:
    "Kumpulan video, wawancara, materi, dan dokumentasi kegiatan CV. Bunga Putra Bangsa.",
};

export default async function VideoPage() {
  const videos = await client.fetch<VideoYouTube[]>(
    ALL_VIDEOS_QUERY,
    {},
    { next: { revalidate: 30 } },
  );

  return (
    <main className="documentation-page video-index-page">
      <div className="container documentation-index-container">
        <nav className="documentation-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Beranda</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Video</span>
        </nav>

        <Link className="documentation-back" href="/">
          <span aria-hidden="true">←</span> Kembali ke beranda
        </Link>

        <header className="documentation-index-heading">
          <span className="eyebrow">CV. Bunga Putra Bangsa</span>
          <h1>Video</h1>
          <p>
            Kumpulan video, wawancara, materi, dan dokumentasi kegiatan dari
            Muis Andhika dan CV. Bunga Putra Bangsa.
          </p>
        </header>

        {videos.length > 0 ? (
          <div className="video-index-grid">
            {videos.map((video) => (
              <YouTubeVideoCard
                key={video._id}
                video={video}
                variant="listing"
                formattedDate={
                  video.tanggalPublikasi
                    ? formatTanggalKegiatan(video.tanggalPublikasi)
                    : undefined
                }
              />
            ))}
          </div>
        ) : (
          <p className="activity-empty">Belum ada video yang tersedia.</p>
        )}
      </div>
    </main>
  );
}
