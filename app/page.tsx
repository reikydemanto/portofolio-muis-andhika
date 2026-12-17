/* eslint-disable @next/next/no-img-element */
import Navbar from "./components/Navbar";
import HeroCarousel from "./components/HeroCarousel";
import ThemePicker from "./components/ThemePicker";
import { content as c } from "./data/content";
import { client } from "./sanity/client";
import Link from "next/link";
import DocumentationCard from "./components/DocumentationCard";
import {
  DOKUMENTASI_TERBARU_QUERY,
  JUMLAH_DOKUMENTASI_QUERY,
  type DokumentasiCardData,
} from "./sanity/dokumentasi";
import YouTubeVideoCard from "./components/YouTubeVideoCard";
import { VIDEO_HOMEPAGE_QUERY, type HomepageVideoData } from "./sanity/videos";
import {
  LEGALITAS_HOMEPAGE_QUERY,
  type LegalitasPerusahaan,
} from "./sanity/legalitas";

const pad = (n: number) => String(n + 1).padStart(2, "0");

export default async function Home() {
  const [activities, activityCount, videoData, legalitas] = await Promise.all([
    client.fetch<DokumentasiCardData[]>(DOKUMENTASI_TERBARU_QUERY),
    client.fetch<number>(JUMLAH_DOKUMENTASI_QUERY),
    client.fetch<HomepageVideoData>(
      VIDEO_HOMEPAGE_QUERY,
      {},
      { next: { revalidate: 30 } },
    ),
    client.fetch<LegalitasPerusahaan | null>(
      LEGALITAS_HOMEPAGE_QUERY,
      {},
      { next: { revalidate: 30 } },
    ),
  ]);
  const mainVideo = videoData.featuredVideo ?? videoData.latestVideos[0] ?? null;
  const sideVideos = mainVideo
    ? videoData.latestVideos.filter((video) => video._id !== mainVideo._id).slice(0, 2)
    : [];
  const formatLegalitasDate = (date: string) => {
    const dateValue = new Date(`${date}T00:00:00Z`);
    if (Number.isNaN(dateValue.getTime())) return date;

    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }).format(dateValue);
  };
  const identitasFields = legalitas
    ? [
        { label: "Nama badan usaha", value: legalitas.namaBadanUsaha },
        { label: "Bentuk badan usaha", value: legalitas.bentukBadanUsaha },
        { label: "Nomor akta pendirian", value: legalitas.nomorAkta },
        {
          label: "Tanggal akta pendirian",
          value: legalitas.tanggalAkta ? formatLegalitasDate(legalitas.tanggalAkta) : null,
        },
        { label: "Notaris", value: legalitas.namaNotaris },
        { label: "Kedudukan notaris", value: legalitas.kedudukanNotaris },
        { label: "Domisili perusahaan", value: legalitas.domisiliPerusahaan },
      ].filter((field): field is { label: string; value: string } => Boolean(field.value))
    : [];
  const perpajakanFields = legalitas
    ? [
        { label: "Jenis wajib pajak", value: legalitas.jenisWajibPajak },
        { label: "Status", value: legalitas.statusPerpajakan },
        {
          label: "Tanggal terdaftar",
          value: legalitas.tanggalTerdaftar
            ? formatLegalitasDate(legalitas.tanggalTerdaftar)
            : null,
        },
      ].filter((field): field is { label: string; value: string } => Boolean(field.value))
    : [];

  return (
    <>
      <Navbar brand={c.site.brand} links={c.nav.links} cta={c.nav.cta} />

      <main>
        <section className="hero" id="beranda">
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">{c.hero.eyebrow}</span>
              <h1>
                <span>{c.hero.title}</span>
                <em>{c.hero.emphasis}</em>
              </h1>
              <p>{c.hero.text}</p>
              <div className="hero-actions">
                <a className="button" href={c.hero.primary.href}>
                  {c.hero.primary.label} <span>↗</span>
                </a>
                <a className="button button-outline" href={c.hero.secondary.href}>
                  {c.hero.secondary.label}
                </a>
              </div>
              <div className="hero-note">
                <span className="note-dot" /> {c.hero.note}
              </div>
            </div>
            <div className="hero-visual">
              <HeroCarousel />
              <div className="photo-label">
                <strong>{c.hero.labelName}</strong>
                <span>{c.hero.labelRole}</span>
              </div>
            </div>
          </div>
        </section>

        <div className="intro-strip">
          <div className="container intro-strip-inner">
            <p>{c.strip.quote}</p>
            <span>{c.strip.label}</span>
          </div>
        </div>

        <section className="section" id="tentang">
          <div className="container about-grid">
            <div className="about-image">
              <img src={c.about.image} alt={c.about.alt} />
              <div className="image-caption">{c.about.caption}</div>
            </div>
            <div className="about-copy">
              <span className="eyebrow">{c.about.eyebrow}</span>
              <h2>{c.about.title}</h2>
              {c.about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <div className="stats">
                {c.about.stats.map((s) => (
                  <div className="stat" key={s.label}>
                    <strong>{s.value}</strong>
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>
              <div className="skills">
                <small>{c.about.skillsLabel}</small>
                {c.about.skills.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="pengalaman" style={{ borderTop: "1px solid var(--line)" }}>
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">{c.experience.eyebrow}</span>
              <h2>{c.experience.title}</h2>
              <p>{c.experience.text}</p>
            </div>
            <div className="experience-grid">
              {c.experience.items.map((it, index) => (
                <article
                  className={`experience-item${index === 2 ? " experience-item-wide" : ""}`}
                  key={`${it.year}-${it.role}`}
                >
                  <div className="experience-meta">
                    <span className="experience-number">{String(index + 1).padStart(2, "0")}</span>
                    <span className="experience-period">{it.year}</span>
                  </div>
                  <div className="experience-copy">
                    <h3>{it.role}</h3>
                    <span className="experience-org">{it.org}</span>
                    <p>{it.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section focus" id="fokus">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">{c.focus.eyebrow}</span>
              <h2>{c.focus.title}</h2>
              <p>{c.focus.text}</p>
            </div>
            <div className="focus-grid">
              {c.focus.items.map((it, i) => (
                <article className="focus-card" key={it.title}>
                  <span className="focus-number">{pad(i)} /</span>
                  <h3>{it.title}</h3>
                  <p>{it.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {legalitas && (
          <section className="section legalitas-preview" id="legalitas">
            <div className="container">
              <div className="section-head">
                <span className="eyebrow">LEGALITAS PERUSAHAAN</span>
                <h2>Identitas dan Legalitas Perusahaan</h2>
                <p>
                  Informasi identitas badan usaha dan administrasi perpajakan CV. Bunga Putra
                  Bangsa sebagai bagian dari komitmen terhadap profesionalitas dan kepercayaan
                  mitra.
                </p>
              </div>
              <div className="legalitas-groups">
                {identitasFields.length > 0 && (
                  <section className="legalitas-info-group" aria-labelledby="legalitas-identitas">
                    <h3 id="legalitas-identitas">Identitas dan Pendirian Perusahaan</h3>
                    <dl className="legalitas-info-grid">
                      {identitasFields.map(({ label, value }) => (
                        <div className="legalitas-info-item" key={label}>
                          <dt>{label}</dt>
                          <dd>{value}</dd>
                        </div>
                      ))}
                    </dl>
                  </section>
                )}
                {perpajakanFields.length > 0 && (
                  <section className="legalitas-info-group" aria-labelledby="legalitas-perpajakan">
                    <h3 id="legalitas-perpajakan">Administrasi Perpajakan</h3>
                    <dl className="legalitas-info-grid">
                      {perpajakanFields.map(({ label, value }) => (
                        <div className="legalitas-info-item" key={label}>
                          <dt>{label}</dt>
                          <dd>{value}</dd>
                        </div>
                      ))}
                    </dl>
                  </section>
                )}
              </div>
            </div>
          </section>
        )}

        <section className="section" id="video">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">{c.video.eyebrow}</span>
              <h2>{c.video.title}</h2>
              <p>{c.video.text}</p>
            </div>
            {mainVideo ? (
              <div className={`video-grid${sideVideos.length === 0 ? " video-grid-single" : ""}`}>
                <YouTubeVideoCard video={mainVideo} variant="main" />
                {sideVideos.length > 0 && (
                  <div className="video-side">
                    {sideVideos.map((video) => (
                      <YouTubeVideoCard key={video._id} video={video} variant="side" />
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <p className="activity-empty">Belum ada video yang tersedia.</p>
            )}
            <div className="video-actions activity-more">
              {videoData.total > 3 && (
                <Link className="button button-outline" href="/video">
                  Lihat Semua Video <span>↗</span>
                </Link>
              )}
              <a
                className="text-link"
                href={c.video.channel.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {c.video.channel.label} <span>↗</span>
              </a>
            </div>
          </div>
        </section>

        <section
          className="section"
          id="kegiatan"
          style={{ background: "var(--alt)", borderBlock: "1px solid var(--line)" }}
        >
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">{c.activities.eyebrow}</span>
              <h2>{c.activities.title}</h2>
              <p>{c.activities.text}</p>
            </div>
            {activities.length > 0 ? (
              <div className="activity-grid">
                {activities.map((activity) => (
                  <DocumentationCard key={activity._id} activity={activity} />
                ))}
              </div>
            ) : (
              <p className="activity-empty">Belum ada dokumentasi kegiatan yang tersedia.</p>
            )}
            {activityCount > 3 && (
              <div className="activity-more">
                <Link className="button button-outline" href="/dokumentasi">
                  Lihat Semua Dokumentasi <span>↗</span>
                </Link>
              </div>
            )}
          </div>
        </section>

        <section className="section quote-section">
          <div className="container">
            <div className="quote-mark">“</div>
            <blockquote>{c.testimonial.quote}</blockquote>
            <div className="quote-author">{c.testimonial.author}</div>
          </div>
        </section>

        <section className="contact" id="kontak">
          <div className="container">
            <div className="contact-box">
              <div>
                <span className="eyebrow">{c.contact.eyebrow}</span>
                <h2>{c.contact.title}</h2>
                <p>{c.contact.text}</p>
              </div>
              <a className="button" href={c.contact.button.href} target="_blank" rel="noopener noreferrer">
                {c.contact.button.label} ↗
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-inner">
          <a className="footer-brand" href="#beranda">
            {c.site.brand}
            <span style={{ color: "#FF7B7B" }}>.</span>
          </a>
          <span>{c.footer.copyright}</span>
          <div className="footer-links">
            {c.footer.links.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </footer>

      <ThemePicker />
    </>
  );
}
