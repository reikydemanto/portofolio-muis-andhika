// Semua teks & gambar halaman ada di sini.
// Nanti bagian ini bisa diganti dengan data dari Sanity.
export const content = {
  site: { brand: "ARDI", name: "Ardi Pratama" },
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
    eyebrow: "Pembicara · Fasilitator · Motivator",
    title: "Menumbuhkan potensi,",
    emphasis: "menggerakkan perubahan.",
    text: "Saya Ardi Pratama. Mendampingi individu, komunitas, dan organisasi untuk bertumbuh melalui pembelajaran, kepemimpinan, dan pengembangan diri.",
    primary: { href: "#kontak", label: "Diskusikan Kolaborasi" },
    secondary: { href: "#tentang", label: "Kenali Saya" },
    note: "Terbuka untuk seminar, pelatihan, dan kolaborasi.",
    image: "/images/hero.svg",
    alt: "Potret Ardi Pratama mengenakan pakaian formal",
    labelName: "Ardi Pratama",
    labelRole: "Pembicara & Penggerak Perubahan",
  },
  strip: {
    quote: "“Perubahan besar dimulai dari langkah kecil yang dilakukan dengan konsisten.”",
    label: "Prinsip perjalanan",
  },
  about: {
    eyebrow: "Tentang Saya",
    title: "Membangun ruang untuk belajar dan bertumbuh.",
    paragraphs: [
      "Saya percaya setiap orang memiliki potensi untuk berkembang. Melalui pengalaman di bidang pengembangan sumber daya manusia, pendidikan, dan kegiatan sosial, saya berupaya menghadirkan proses belajar yang relevan dan bisa diterapkan.",
      "Fokus saya adalah membantu peserta menemukan perspektif baru, menyusun langkah nyata, dan membangun kebiasaan positif dalam kehidupan maupun pekerjaan.",
    ],
    stats: [
      { value: "10+", label: "Tahun pengalaman" },
      { value: "80+", label: "Forum & kegiatan" },
      { value: "2K+", label: "Peserta kegiatan" },
    ],
    skillsLabel: "Keahlian",
    skills: ["Public Speaking", "Fasilitasi", "Pengembangan SDM", "Kepemimpinan", "Penyusunan Modul", "Coaching"],
    image: "/images/about.svg",
    alt: "Sesi diskusi dan pembelajaran bersama komunitas",
    caption: "Belajar · Bertumbuh · Berdampak",
  },
  experience: {
    eyebrow: "Pengalaman",
    title: "Perjalanan profesional.",
    text: "Peran dan pengalaman yang membentuk cara saya mendampingi orang lain bertumbuh.",
    items: [
      { year: "2022 — Sekarang", role: "Pembicara & Fasilitator Independen", org: "Berbagai organisasi dan komunitas", text: "Mengisi seminar, pelatihan, dan sesi fasilitasi bertema kepemimpinan dan pengembangan diri." },
      { year: "2018 — 2022", role: "Trainer Pengembangan SDM", org: "Nama Lembaga Pelatihan", text: "Merancang dan membawakan program pelatihan untuk peserta dari berbagai instansi dan perusahaan." },
      { year: "2015 — 2018", role: "Koordinator Program Pendidikan", org: "Nama Organisasi", text: "Mengelola program belajar, tim relawan, dan kolaborasi dengan sekolah serta komunitas." },
      { year: "2013 — 2015", role: "Penggerak Komunitas", org: "Komunitas Lokal", text: "Memulai kegiatan sosial dan ruang belajar bersama bagi pemuda di lingkungan sekitar." },
    ],
  },
  focus: {
    eyebrow: "Bidang Kegiatan",
    title: "Hal yang saya kerjakan.",
    text: "Topik dan pendekatan yang dapat disesuaikan dengan kebutuhan individu, komunitas, maupun organisasi.",
    items: [
      { title: "Motivasi & Pengembangan Diri", text: "Membangun pola pikir, kepercayaan diri, dan kebiasaan untuk berkembang." },
      { title: "Kepemimpinan", text: "Mengembangkan kapasitas kepemimpinan, komunikasi, dan kerja sama tim." },
      { title: "Pelatihan & Fasilitasi", text: "Merancang sesi belajar yang partisipatif, terarah, dan aplikatif." },
    ],
  },
  video: {
    eyebrow: "Video Pilihan",
    title: "Gagasan dan cerita dalam video.",
    text: "Cuplikan materi, wawancara, dan dokumentasi kegiatan. Tautan video dapat diarahkan ke kanal YouTube.",
    main: { tag: "Materi Utama", title: "Menemukan Potensi dan Tujuan dalam Diri", href: "https://www.youtube.com/", image: "/images/video-utama.svg", alt: "Pembicara sedang menyampaikan materi di atas panggung" },
    side: [
      { tag: "Seminar", title: "Membangun Mental Bertumbuh", href: "https://www.youtube.com/", image: "/images/video-1.svg", alt: "Suasana seminar dan peserta" },
      { tag: "Wawancara", title: "Belajar Memimpin dari Hal Sederhana", href: "https://www.youtube.com/", image: "/images/video-2.svg", alt: "Diskusi kelompok dalam pelatihan" },
    ],
    channel: { href: "https://www.youtube.com/", label: "Lihat kanal YouTube" },
  },
  activities: {
    eyebrow: "Dokumentasi",
    title: "Beberapa kegiatan terbaru.",
    text: "Potret perjalanan, kolaborasi, dan ruang belajar bersama berbagai komunitas.",
    items: [
      { tag: "Pelatihan · 2026", title: "Workshop Kepemimpinan Muda", text: "Sesi pembelajaran dan diskusi untuk mengembangkan kapasitas pemimpin muda.", image: "/images/kegiatan-1.svg", alt: "Peserta mengikuti pelatihan di ruang kelas" },
      { tag: "Komunitas · 2026", title: "Bergerak Bersama Masyarakat", text: "Kolaborasi komunitas untuk membangun lingkungan yang lebih berdaya.", image: "/images/kegiatan-2.svg", alt: "Komunitas berkumpul dalam kegiatan bersama" },
      { tag: "Seminar · 2025", title: "Ruang Inspirasi dan Aksi", text: "Berbagi gagasan dan pengalaman untuk mendorong perubahan positif.", image: "/images/kegiatan-3.svg", alt: "Pembicara memberikan materi dalam seminar" },
    ],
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
    copyright: "© 2026 Ardi Pratama. Seluruh hak cipta dilindungi.",
    links: [
      { href: "#tentang", label: "Tentang" },
      { href: "#video", label: "Video" },
      { href: "#kontak", label: "Kontak" },
    ],
  },
};
