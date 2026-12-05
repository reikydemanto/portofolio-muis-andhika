"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import type { VideoYouTube } from "../sanity/videos";
import { getYouTubeThumbnailUrl, getYouTubeVideoId } from "../video/youtube";

type YouTubeVideoCardProps = {
  video: VideoYouTube;
  variant?: "main" | "side" | "listing";
  formattedDate?: string;
};

export default function YouTubeVideoCard({
  video,
  variant = "listing",
  formattedDate,
}: YouTubeVideoCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoId = getYouTubeVideoId(video.urlYouTube);
  const thumbnailUrl =
    video.thumbnail?.asset?.url ??
    (videoId ? getYouTubeThumbnailUrl(videoId) : null);
  const title = video.judulVideo || "Video tanpa judul";

  return (
    <article className={`video-card video-card-${variant}`}>
      <div className="video-thumb">
        {isPlaying && videoId ? (
          <iframe
            className="video-embed"
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
            title={`Pemutar video: ${title}`}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <>
            {thumbnailUrl ? (
              <img src={thumbnailUrl} alt={`Thumbnail video: ${title}`} loading="lazy" />
            ) : (
              <div className="video-thumbnail-empty">Thumbnail video belum tersedia</div>
            )}
            {videoId && (
              <button
                className="play"
                type="button"
                aria-label={`Putar video: ${title}`}
                onClick={() => setIsPlaying(true)}
              >
                <span aria-hidden="true">▶</span>
              </button>
            )}
          </>
        )}
      </div>
      <div className="video-info">
        <small>{video.kategori || "Video"}</small>
        <h3>{title}</h3>
        {formattedDate && video.tanggalPublikasi && (
          <time className="video-date" dateTime={video.tanggalPublikasi}>
            {formattedDate}
          </time>
        )}
      </div>
    </article>
  );
}
