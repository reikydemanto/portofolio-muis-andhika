/* eslint-disable @next/next/no-img-element */
import Navbar from "./components/Navbar";
import ThemePicker from "./components/ThemePicker";
import { content as c } from "./data/content";

const pad = (n: number) => String(n + 1).padStart(2, "0");

export default function Home() {
  return (
    <>
      <Navbar brand={c.site.brand} links={c.nav.links} cta={c.nav.cta} />

      <main>
        <section className="hero" id="beranda">
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">{c.hero.eyebrow}</span>
              <h1>
                {c.hero.title} <em>{c.hero.emphasis}</em>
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
              <div className="hero-photo">
                <img src={c.hero.image} alt={c.hero.alt} />
              </div>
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
            <div className="timeline">
              {c.experience.items.map((it) => (
                <div className="tl-item" key={it.year}>
                  <div className="tl-year">{it.year}</div>
                  <div>
                    <h3>{it.role}</h3>
                    <span className="tl-org">{it.org}</span>
                    <p>{it.text}</p>
                  </div>
                </div>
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

        <section className="section" id="video">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">{c.video.eyebrow}</span>
              <h2>{c.video.title}</h2>
              <p>{c.video.text}</p>
            </div>
            <div className="video-grid">
              <a className="video-card" href={c.video.main.href} target="_blank" rel="noopener noreferrer">
                <div className="video-thumb">
                  <img src={c.video.main.image} alt={c.video.main.alt} />
                  <div className="play">
                    <span>▶</span>
                  </div>
                </div>
                <div className="video-info">
                  <small>{c.video.main.tag}</small>
                  <h3>{c.video.main.title}</h3>
                </div>
              </a>
              <div className="video-side">
                {c.video.side.map((v) => (
                  <a className="video-card" key={v.title} href={v.href} target="_blank" rel="noopener noreferrer">
                    <div className="video-thumb">
                      <img src={v.image} alt={v.alt} />
                    </div>
                    <div className="video-info">
                      <small>{v.tag}</small>
                      <h3>{v.title}</h3>
                    </div>
                  </a>
                ))}
              </div>
            </div>
            <a className="text-link" href={c.video.channel.href} target="_blank" rel="noopener noreferrer">
              {c.video.channel.label} <span>↗</span>
            </a>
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
            <div className="activity-grid">
              {c.activities.items.map((a) => (
                <article className="activity-card" key={a.title}>
                  <img src={a.image} alt={a.alt} />
                  <div className="activity-content">
                    <span>{a.tag}</span>
                    <h3>{a.title}</h3>
                    <p>{a.text}</p>
                  </div>
                </article>
              ))}
            </div>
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
