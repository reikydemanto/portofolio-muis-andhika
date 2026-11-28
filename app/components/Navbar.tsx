"use client";

import { useState } from "react";

type NavLink = { href: string; label: string };

export default function Navbar({
  brand,
  links,
  cta,
}: {
  brand: string;
  links: NavLink[];
  cta: NavLink;
}) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <div className="nav-wrap">
      <nav className="container" aria-label="Navigasi utama">
        <a className="brand" href="#beranda">
          {brand}
          <span>.</span>
        </a>
        <button
          className="menu-btn"
          aria-label="Buka menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "×" : "☰"}
        </button>
        <div className={`nav-links${open ? " open" : ""}`}>
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={close}>
              {l.label}
            </a>
          ))}
          <a href={cta.href} className="nav-cta" onClick={close}>
            {cta.label}
          </a>
        </div>
      </nav>
    </div>
  );
}
