import Link from "next/link";
import type { Metadata } from "next";
import DocumentationCard from "../components/DocumentationCard";
import { client } from "../sanity/client";
import { SEMUA_DOKUMENTASI_QUERY, type DokumentasiCardData } from "../sanity/dokumentasi";

export const metadata: Metadata = {
  title: "Dokumentasi Kegiatan | Muis Andhika",
  description:
    "Dokumentasi aktivitas, program, dan kolaborasi CV. Bunga Putra Bangsa.",
};

export default async function DokumentasiPage() {
  const activities = await client.fetch<DokumentasiCardData[]>(SEMUA_DOKUMENTASI_QUERY);

  return (
    <main className="documentation-page documentation-index-page">
      <div className="container documentation-index-container">
        <nav className="documentation-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Beranda</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Dokumentasi Kegiatan</span>
        </nav>

        <Link className="documentation-back" href="/">
          <span aria-hidden="true">←</span> Kembali ke beranda
        </Link>

        <header className="documentation-index-heading">
          <span className="eyebrow">CV. Bunga Putra Bangsa</span>
          <h1>Dokumentasi Kegiatan</h1>
          <p>
            Rekam kegiatan, program, dan kolaborasi dalam pengembangan SDM,
            pendidikan, pelatihan, serta pemberdayaan masyarakat.
          </p>
        </header>

        {activities.length > 0 ? (
          <div className="documentation-index-grid">
            {activities.map((activity) => (
              <DocumentationCard key={activity._id} activity={activity} />
            ))}
          </div>
        ) : (
          <p className="activity-empty">Belum ada dokumentasi kegiatan yang tersedia.</p>
        )}
      </div>
    </main>
  );
}
