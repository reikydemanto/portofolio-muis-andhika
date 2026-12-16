import type { Metadata } from "next";
import Link from "next/link";
import { client } from "../sanity/client";
import { LEGALITAS_LENGKAP_QUERY, type LegalitasPerusahaan } from "../sanity/legalitas";

export const metadata: Metadata = {
  title: "Legalitas Perusahaan | Muis Andhika",
  description: "Informasi identitas dan administrasi CV. Bunga Putra Bangsa.",
};

const statusPerpajakanLabels: Record<string, string> = {
  terdaftar: "Terdaftar sebagai wajib pajak",
  "belum-dikonfirmasi": "Status belum dikonfirmasi",
  "tidak-dipublikasikan": "Informasi tidak ditampilkan untuk publik",
};

const informasiSktLabels: Record<string, string> = {
  tersedia: "Informasi tersedia; nomor surat tidak ditampilkan",
  "belum-dikonfirmasi": "Informasi belum dikonfirmasi",
  "tidak-dipublikasikan": "Informasi tidak ditampilkan untuk publik",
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

function formatTanggalAkta(date: string) {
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
  const dokumen = legalitas?.dokumen?.filter((item) => item.fileUrl) ?? [];
  const statusPajak = legalitas?.statusPerpajakan
    ? statusPerpajakanLabels[legalitas.statusPerpajakan]
    : null;
  const informasiSkt = legalitas?.informasiSkt
    ? informasiSktLabels[legalitas.informasiSkt]
    : null;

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
          <span className="eyebrow">CV. Bunga Putra Bangsa</span>
          <h1>Legalitas Perusahaan</h1>
          <p>
            Informasi identitas badan usaha dan administrasi perusahaan sebagai bagian dari
            komitmen terhadap profesionalitas dan kepercayaan mitra.
          </p>
        </header>

        {legalitas?.deskripsi && <p className="legalitas-description">{legalitas.deskripsi}</p>}

        <section className="legalitas-detail-section" aria-labelledby="identitas-heading">
          <div className="legalitas-detail-heading">
            <span className="eyebrow">Identitas</span>
            <h2 id="identitas-heading">Identitas Badan Usaha</h2>
          </div>
          <dl className="legalitas-info-grid">
            <InfoItem label="Nama badan usaha" value={legalitas?.namaBadanUsaha} />
            <InfoItem label="Bentuk badan usaha" value={legalitas?.bentukBadanUsaha} />
            <InfoItem label="Alamat atau domisili usaha" value={legalitas?.alamat} />
            <InfoItem label="Nomor akta pendirian" value={legalitas?.nomorAkta} />
            <InfoItem
              label="Tanggal akta pendirian"
              value={legalitas?.tanggalAkta ? formatTanggalAkta(legalitas.tanggalAkta) : null}
            />
          </dl>
          {!legalitas?.namaBadanUsaha &&
            !legalitas?.bentukBadanUsaha &&
            !legalitas?.alamat &&
            !legalitas?.nomorAkta &&
            !legalitas?.tanggalAkta && (
              <p className="legalitas-empty">Informasi identitas belum tersedia untuk ditampilkan.</p>
            )}
        </section>

        <section className="legalitas-detail-section" aria-labelledby="pajak-heading">
          <div className="legalitas-detail-heading">
            <span className="eyebrow">Administrasi</span>
            <h2 id="pajak-heading">Administrasi Perpajakan</h2>
          </div>
          <dl className="legalitas-info-grid">
            <InfoItem label="Status wajib pajak" value={statusPajak} />
            <InfoItem label="Surat Keterangan Terdaftar (SKT)" value={informasiSkt} />
            <InfoItem
              label="NPWP"
              value="Nomor NPWP tidak ditampilkan untuk menjaga keamanan data."
            />
          </dl>
        </section>

        <section className="legalitas-detail-section" aria-labelledby="dokumen-heading">
          <div className="legalitas-detail-heading">
            <span className="eyebrow">Publikasi</span>
            <h2 id="dokumen-heading">Dokumen Legalitas</h2>
            <p>
              Hanya dokumen yang telah disensor, disetujui, dan diaktifkan untuk publikasi yang
              ditampilkan.
            </p>
          </div>
          {dokumen.length > 0 ? (
            <ul className="legalitas-document-grid">
              {dokumen.map((item) => (
                <li className="legalitas-document-card" key={item._key}>
                  <span className="legalitas-document-type">{item.jenisDokumen}</span>
                  <h3>{item.namaDokumen}</h3>
                  {item.keterangan && <p>{item.keterangan}</p>}
                  <a
                    className="button button-outline legalitas-document-link"
                    href={item.fileUrl ?? undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Lihat Dokumen <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="legalitas-empty">Belum ada dokumen legalitas yang disetujui untuk publikasi.</p>
          )}
        </section>
      </div>
    </main>
  );
}
