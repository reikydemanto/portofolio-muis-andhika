// Semua teks & gambar halaman ada di sini.
// Nanti bagian ini bisa diganti dengan data dari Sanity.
export const content = {
  site: { brand: "CV BPB", name: "Muis Andhika" },
  nav: {
    links: [
      { href: "#tentang", label: "Tentang" },
      { href: "#pengalaman", label: "Pengalaman" },
      { href: "#fokus", label: "Bidang" },
      { href: "#video", label: "Video" },
      { href: "#kegiatan", label: "Kegiatan" },
    ],
    cta: { href: "#kontak", label: "Hubungi Saya" },
  },
  hero: {
    eyebrow: "CV. BUNGA PUTRA BANGSA",
    title: "Menumbuhkan Karakter,",
    emphasis: "Mengasah Keterampilan, Mewujudkan Kemandirian.",
    text: "Mitra terpercaya untuk pengembangan SDM, pelatihan vokasi dan kewirausahaan, event & outbound.",
    primary: { href: "#kontak", label: "Diskusikan Kolaborasi" },
    secondary: { href: "#tentang", label: "Kenali Saya" },
    note: "Terbuka untuk seminar, pelatihan, dan kolaborasi.",
    image: "/images/hero.svg",
    alt: "Potret Muis Andhika mengenakan pakaian formal",
    labelName: "Muis Andhika, S.Psi., S.M., M.M.",
    labelRole: "Praktisi Pengembangan SDM dan Pemberdayaan Masyarakat",
  },
  strip: {
    quote: "“Perubahan besar dimulai dari langkah kecil yang dilakukan dengan konsisten.”",
    label: "Prinsip perjalanan",
  },
  about: {
    eyebrow: "Tentang Saya",
    title: "Memahami Manusia, Mengembangkan Potensi, Mewujudkan Kemandirian.",
    paragraphs: [
      "Perjalanan saya membangun dan memimpin CV. Bunga Putra Bangsa (CV. BPB) berangkat dari ketertarikan terhadap bagaimana manusia bertumbuh dan bagaimana sebuah gagasan dapat diwujudkan melalui proses yang terarah. Berbasis di Kota Malang, saya mengembangkan berbagai program di bidang pengembangan SDM, pendidikan, kewirausahaan, pelatihan keterampilan, event, dan outbound.",

      "Dalam setiap proses, saya percaya bahwa keberhasilan berawal dari kemauan untuk mendengarkan, memahami kebutuhan, dan menyusun langkah yang tepat. Melalui pendekatan yang humanis, terstruktur, dan kolaboratif, saya berupaya menghadirkan ruang belajar dan berkarya yang relevan, adaptif, serta memberikan manfaat bagi individu, organisasi, dan masyarakat."
    ],

    stats: [
      { value: "2012–2026", label: "Arsip Kegiatan" },
      { value: "Malang Raya", label: "Wilayah Jangkauan" },
      { value: "6", label: "Bidang Layanan" },
    ],

    skillsLabel: "Bidang Kompetensi",
    skills: [
      "Pengembangan SDM & Psikologi",
      "Edukasi & Pembinaan Generasi",
      "Kemitraan Instansi & Publik",
      "Pelatihan Vokasi & UMKM",
      "Event",
      "Outbound"
    ],

    image: "/images/tentang-saya.webp",
    alt: "Sesi diskusi dan pembelajaran bersama komunitas",
    caption: "Muis Andhika · Founder CV. Bunga Putra Bangsa",
  },
  experience: {
    eyebrow: "Pengalaman",
    title: "Rekam Jejak & Kolaborasi",
    text: "Perjalanan, kolaborasi, dan kontribusi dalam pengembangan manusia dan masyarakat.",
    items: [
      {
        year: "2012 — 2026",
        role: "Pengembangan Program & Kemitraan",
        org: "CV. Bunga Putra Bangsa",
        text: "Pelaksanaan berbagai program di bidang pengembangan SDM, pendidikan, pelatihan vokasi, kewirausahaan, event, dan outbound.",
      },
      {
        year: "Lintas Sektor",
        role: "Kolaborasi dan Kemitraan",
        org: "Instansi Pemerintah, Kepolisian, dan Institusi Pendidikan",
        text: "Menjangkau berbagai mitra, mulai dari instansi pemerintah, institusi kepolisian, badan narkotika, badan usaha, organisasi kepemudaan, hingga institusi pendidikan dasar, menengah, dan perguruan tinggi.",
      },
      {
        year: "Kepemimpinan",
        role: "Membangun dan Memimpin Perusahaan",
        org: "CV. Bunga Putra Bangsa (CV. BPB)",
        text: "Membangun dan memimpin CV. BPB sebagai wadah kolaborasi untuk menghadirkan program pengembangan SDM, pendidikan, kewirausahaan, pelatihan keterampilan, event, dan outbound.",
      },
    ],
  },

  focus: {
    eyebrow: "Bidang Kegiatan",
    title: "Ruang untuk Mengembangkan Potensi.",
    text: "Berbagai bidang layanan dan program yang kami hadirkan untuk mendukung pertumbuhan individu, komunitas, dan organisasi.",
    items: [
      {
        title: "Pengembangan SDM & Psikologi",
        text: "Mendukung pengembangan potensi, karakter, dan kualitas sumber daya manusia melalui pendekatan yang humanis."
      },
      {
        title: "Edukasi & Pembinaan Generasi",
        text: "Menghadirkan kegiatan edukasi dan pembinaan untuk mendukung perkembangan karakter serta potensi generasi muda."
      },
      {
        title: "Kemitraan Instansi & Publik",
        text: "Membangun kolaborasi dengan instansi pemerintah, lembaga, organisasi, dan berbagai elemen masyarakat."
      },
      {
        title: "Pelatihan Vokasi & UMKM",
        text: "Menghadirkan pelatihan keterampilan praktis dan kewirausahaan untuk meningkatkan kompetensi serta kemandirian usaha."
      },
      {
        title: "Event",
        text: "Merancang dan menyelenggarakan kegiatan yang disesuaikan dengan kebutuhan instansi, organisasi, dan komunitas."
      },
      {
        title: "Outbound",
        text: "Menghadirkan aktivitas luar ruang untuk membangun kebersamaan, komunikasi, dan kerja sama tim."
      },
    ],
  },

  video: {
    eyebrow: "Video Pilihan",
    title: "Gagasan dan cerita dalam video.",
    text: "Cuplikan materi, wawancara, dan dokumentasi kegiatan. Pilih video untuk langsung menontonnya di sini.",
    channel: { href: "https://www.youtube.com/", label: "Lihat kanal YouTube" },
  },
  activities: {
    eyebrow: "Dokumentasi",
    title: "Beberapa kegiatan terbaru.",
    text: "Potret perjalanan, kolaborasi, dan ruang belajar bersama berbagai komunitas.",
  },
  testimonial: {
    quote: "Materi yang disampaikan relevan dan membuka perspektif baru. Peserta juga diajak untuk menyusun langkah nyata setelah kegiatan.",
    author: "— Testimoni peserta kegiatan",
  },
  contact: {
    eyebrow: "Mari Terhubung",
    title: "Punya agenda atau ide kolaborasi?",
    text: "Hubungi saya untuk membicarakan kebutuhan kegiatan dan bentuk kerja sama.",
    button: { href: "https://wa.me/6281234567890", label: "Hubungi via WhatsApp" },
  },
  footer: {
    copyright: "© 2026 Muis Andhika. Seluruh hak cipta dilindungi.",
    links: [
      { href: "#tentang", label: "Tentang" },
      { href: "#video", label: "Video" },
      { href: "#kontak", label: "Kontak" },
    ],
  },
};
