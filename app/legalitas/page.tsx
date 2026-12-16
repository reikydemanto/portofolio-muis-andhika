import type { Metadata } from "next";
import Link from "next/link";
import { client } from "../sanity/client";
import { LEGALITAS_LENGKAP_QUERY, type LegalitasPerusahaan } from "../sanity/legalitas";

export const metadata: Metadata = {
  title: "Legalitas Perusahaan | Muis Andhika",
  description: "Informasi identitas badan usaha dan administrasi perpajakan.",
};

function InfoItem({ label, value }: { label: string; value?: string | null }) {
  if (!value) return null;

  return (
    <div className="legalitas-info-item">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

function formatTanggal(date: string) {
  const dateValue = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(dateValue.getTime())) return date;

  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(dateValue);
}

export default async function LegalitasPage() {
  const legalitas = await client.fetch<LegalitasPerusahaan | null>(
    LEGALITAS_LENGKAP_QUERY,
    {},
    { next: { revalidate: 30 } },
  );

  const hasIdentitas =
    Boolean(legalitas?.namaBadanUsaha) ||
    Boolean(legalitas?.bentukBadanUsaha) ||
    Boolean(legalitas?.nomorAkta) ||
    Boolean(legalitas?.tanggalAkta) ||
    Boolean(legalitas?.namaNotaris) ||
    Boolean(legalitas?.kedudukanNotaris) ||
    Boolean(legalitas?.domisiliPerusahaan);
  const hasPerpajakan =
    Boolean(legalitas?.jenisWajibPajak) ||
    Boolean(legalitas?.statusPerpajakan) ||
    Boolean(legalitas?.tanggalTerdaftar);

  return (
    <main className="legalitas-page">
      <div className="container legalitas-container">
        <nav className="documentation-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Beranda</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Legalitas Perusahaan</span>
        </nav>

        <Link className="documentation-back" href="/">
          <span aria-hidden="true">←</span> Kembali ke beranda
        </Link>

        <header className="legalitas-page-header">
          <span className="eyebrow">Legalitas</span>
          <h1>Legalitas Perusahaan</h1>
          <p>
            Informasi identitas badan usaha dan administrasi perusahaan sebagai bagian dari
            komitmen terhadap profesionalitas dan kepercayaan mitra.
          </p>
        </header>

        {hasIdentitas && legalitas && (
          <section className="legalitas-detail-section" aria-labelledby="identitas-heading">
            <div className="legalitas-detail-heading">
              <span className="eyebrow">Identitas</span>
              <h2 id="identitas-heading">Identitas dan Pendirian Perusahaan</h2>
            </div>
            <dl className="legalitas-info-grid">
              <InfoItem label="Nama badan usaha" value={legalitas.namaBadanUsaha} />
              <InfoItem label="Bentuk badan usaha" value={legalitas.bentukBadanUsaha} />
              <InfoItem label="Nomor akta pendirian" value={legalitas.nomorAkta} />
              <InfoItem
                label="Tanggal akta pendirian"
                value={legalitas.tanggalAkta ? formatTanggal(legalitas.tanggalAkta) : null}
              />
              <InfoItem label="Nama notaris" value={legalitas.namaNotaris} />
              <InfoItem label="Kedudukan notaris" value={legalitas.kedudukanNotaris} />
              <InfoItem label="Domisili perusahaan" value={legalitas.domisiliPerusahaan} />
            </dl>
          </section>
        )}

        {hasPerpajakan && legalitas && (
          <section className="legalitas-detail-section" aria-labelledby="pajak-heading">
            <div className="legalitas-detail-heading">
              <span className="eyebrow">Administrasi</span>
              <h2 id="pajak-heading">Administrasi Perpajakan</h2>
            </div>
            <dl className="legalitas-info-grid">
              <InfoItem label="Jenis wajib pajak" value={legalitas.jenisWajibPajak} />
              <InfoItem label="Status perpajakan" value={legalitas.statusPerpajakan} />
              <InfoItem
                label="Tanggal terdaftar"
                value={legalitas.tanggalTerdaftar ? formatTanggal(legalitas.tanggalTerdaftar) : null}
              />
            </dl>
          </section>
        )}

        {!legalitas && (
          <p className="legalitas-empty">Informasi legalitas belum tersedia untuk ditampilkan.</p>
        )}
      </div>
    </main>
  );
}
