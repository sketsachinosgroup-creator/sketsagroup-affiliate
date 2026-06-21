import { Order } from "./types";

export interface ServicePackage {
  id: string;
  name: string;
  price: number;
  description: string;
  badge?: string;
  features: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  text: string;
  stars: number;
  initial: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  referenceUrl?: string; // Real client reference links
  description: string;
  tags: string[];
  imgSrc?: string;
  isVideoPortfolio?: boolean;
  videoUrl?: string;
  youtubeId?: string;
}

export const websitePackages: ServicePackage[] = [
  {
    id: "web-starter",
    name: "Starter Web",
    price: 1500000,
    description: "Sangat pas untuk meluncurkan penawaran perdana produk baru secara mandiri.",
    features: [
      "Landing Page 1 Halaman Responsif",
      "Company Profile Ringkas 1 Halaman",
      "Domain (.com) & Hosting Premium 1 Tahun",
      "Form Pesanan Terintegrasi WhatsApp Direct",
      "Kustomisasi Ringan Sesuai Brand Guide"
    ]
  },
  {
    id: "web-growth",
    name: "Growth Web",
    price: 2500500,
    description: "Ideal untuk memperluas jangkauan promosi digital dan melayani pesanan bercabang.",
    badge: "Pilihan Utama",
    features: [
      "Landing Page Komprehensif (Hingga 3 Section)",
      "Company Profile Profesional Multi-halaman",
      "Akselerasi Cloud Hosting Terintegrasi",
      "Setup Google Analytics & Tracking Piksel Iklan",
      "Optimalisasi SEO Dasar untuk Google Search",
      "Pelatihan Admin Kelola Konten & Data Prospek"
    ]
  },
  {
    id: "web-ultimate",
    name: "Full Scale Web Autopilot",
    price: 3500000,
    description: "Sistem autopilot digital menyeluruh siap menampung ribuan mitra reseller/afiliasi Anda (Seperti member.marfly.id).",
    badge: "Sistem Terkuat",
    features: [
      "Landing Page Konversi Tinggi & Company Profile Premium",
      "Sistem Member Area Terintegrasi (Portal Register & Login)",
      "Kupon Diskon, Generator Tautan Referal, & Pelacakan Komisi",
      "Simpan File Digital Eksklusif (Proteksi Hak Akses Unduhan)",
      "Integrasi Alur Checkout Pembayaran Otomatis QRIS/VA",
      "Dukungan Teknis Prioritas Bulanan Eksklusif"
    ]
  }
];

export const legalitasPackages: ServicePackage[] = [
  {
    id: "legal-nib",
    name: "NIB Perorangan",
    price: 350000,
    description: "Pengurusan identitas tunggal wajib berusaha bagi pemilik usaha mikro individu.",
    features: [
      "Cetak Sertifikat NIB Elektronik Resmi",
      "Konsultasi Penentuan KBLI (Kesesuaian Sektor Usaha)",
      "Pendampingan Aktivasi Akun Sistem OSS",
      "Proses Cepat (1-2 Hari Kerja Berkas Terbit)"
    ]
  },
  {
    id: "legal-pt-perorangan",
    name: "PT Perorangan Komplit",
    price: 1200000,
    description: "Pendirian Perseroan Terbatas khusus satu pendiri berbadan hukum resmi.",
    badge: "Terlaris",
    features: [
      "Sertifikat Pernyataan Pendirian Kemenkumham RI",
      "Nomor Induk Berusaha (NIB) Atas Nama PT",
      "NPWP Badan Hukum PT Terbit Resmi",
      "KBLI Terintegrasi Aman untuk Rekening Bank PT",
      "Proses Penuh Dibantu Tim Ahli & Paralegal"
    ]
  },
  {
    id: "legal-cv",
    name: "Pendirian CV Lengkap",
    price: 3500000,
    description: "Pendirian badan usaha persekutuan komanditer untuk kemitraan skala menengah.",
    features: [
      "Akta Notaris Pendirian CV Resmi",
      "SK Pengesahan Kemenkumham RI Terbit",
      "NIB Berusaha CV Aktif KBLI Ganda",
      "NPWP Atas Nama CV Mandiri",
      "Draft Akta Pendirian Siap Ditandatangani"
    ]
  }
];

export const sosmedPackages: ServicePackage[] = [
  {
    id: "sosmed-starter",
    name: "Starter Konten",
    price: 1500000,
    description: "Sangat pas untuk merapikan kerapian penampilan visual dasar akun dagang Anda.",
    features: [
      "10 Desain Grafis Feed High-Resolution",
      "5 Video Reels/TikTok Editing Dinamis",
      "Copywriting Caption & Penyusunan Hashtag",
      "Format Layout Grid Estetis Terkini",
      "Revisi Minor 2x Per Paket Desain secara Terjadwal"
    ]
  },
  {
    id: "sosmed-growth",
    name: "Growth Konten Bulanan",
    price: 2500000,
    description: "Paling populer untuk mendongkrak ketertarikan calon pembeli secara berkala.",
    badge: "Paling Populer",
    features: [
      "15 Desain Grafis Feed Premium",
      "8 Video Reels/TikTok Suntingan Kreatif",
      "Riset Topik Konten Edukasi & Interaksi Mingguan",
      "Caption Persuasif Berorientasi Konversi Penjualan",
      "Pengelolaan Jadwal Posting Otomatis 1 Bulan",
      "Laporan evaluasi analitik statistik jangkauan bulanan"
    ]
  },
  {
    id: "sosmed-ultimate",
    name: "Full Scale Konten Premium",
    price: 3000000,
    description: "Eksplorasi jangkauan audiens tak terbatas lewat kolaborasi periklanan terarah.",
    features: [
      "20 Desain Grafis Feed/Story Premium",
      "12 Video Reels/TikTok Narasi Kreatif",
      "Naskah Video/Video Brief Terstruktur",
      "Admin Posting & Moderasi Komentar Followers",
      "Manajemen Setup Kampanye Iklan Berbayar FB/IG Ads",
      "Evaluasi & Optimasi ROI Anggaran Iklan Terinci"
    ]
  }
];

export const isoPackages: ServicePackage[] = [
  {
    id: "iso-single",
    name: "Single Standard ISO",
    price: 80000000,
    description: "Sertifikasi 1 Standar ISO pilihan (misal ISO 9001, 14001, atau 45001) terakreditasi penuh UAF-IAF.",
    badge: "Paket Dasar",
    features: [
      "Pilihan 1 Standar (ISO 9001 / 14001 / 45001 / 22000)",
      "Sertifikat Terakreditasi UAF-IAF Internasional",
      "Proses Fast Track 5 - 14 Hari Kerja",
      "Verifikasi QR Code & Terbit di IAF CertSearch",
      "Pendampingan Penuh Tim Ahli & Pra-Audit",
      "Masa Berlaku Sertifikat 3 Tahun (Tahun 1)"
    ]
  },
  {
    id: "iso-dual",
    name: "Dual Integrated ISO",
    price: 150000000,
    description: "Integrasi 2 Standar ISO sekaligus untuk efisiensi operasional dan meloloskan tender BUMN skala besar.",
    badge: "Paling Populer",
    features: [
      "Kombinasi 2 Standar (misal ISO 9001 + ISO 14001)",
      "Sertifikat Terakreditasi UAF-IAF Internasional",
      "Proses Fast Track 5 - 14 Hari Kerja",
      "Verifikasi QR Code & Terbit di IAF CertSearch",
      "Audit Keamanan Integrasi & Analisis Gap Presisi",
      "Pendampingan Konsultasi Teknis Tanpa Batas"
    ]
  },
  {
    id: "iso-triple",
    name: "Triple Corporate ISO QHSE",
    price: 210000000,
    description: "Paket lengkap standar QHSE (Quality, Health, Safety, Environment) korporasi skala internasional.",
    badge: "Korporat Utama",
    features: [
      "Kombinasi 3 Standar (ISO 9001 + 14001 + 45001)",
      "Sertifikat Terakreditasi UAF-IAF Internasional",
      "Proses Fast Track 5 - 14 Hari Kerja",
      "Verifikasi QR Code & Terbit di IAF CertSearch",
      "Pelatihan Sertifikasi & Simulasi Pra-Audit Lengkap",
      "Dukungan Audit Pengawasan (Surveillance) Gratis"
    ]
  }
];

export const listFAQ: FAQItem[] = [
  {
    question: "Apakah Sketsa Group melayani pembuatan logo dan identitas merek secara kustom?",
    answer: "Ya, benar sekali. Selain melayani pembuatan website interaktif dan kelola konten sosial media, kami memiliki divisi kreatif internal yang fokus merancang branding visual perusahaan, mulai dari desain logo profesional, penataan skema warna identitas, hingga panduan visual merek yang kohesif."
  },
  {
    question: "Berapa lama estimasi pengerjaan website di Sketsa Group?",
    answer: "Secara umum, pengerjaan Landing Page atau Company Profile berkonversi tinggi berkisar antara 7 hingga 14 hari kerja setelah seluruh dokumen referensi produk dan aset perusahaan kami terima lengkap dari klien."
  },
  {
    question: "Bagaimana jaminan keamanan dan legalitas hukum pengurusan NIB?",
    answer: "Semua pendaftaran legalitas badan usaha dan NIB diproses langsung melalui portal resmi lembaga OSS pemerintah secara transparan dan 100% legal. Kami menjamin keabsahan dan keaslian seluruh berkas cetak maupun digital hasil akhir pengurusan izin usaha Anda."
  },
  {
    question: "Apakah saya bisa berkonsultasi gratis terlebih dahulu?",
    answer: "Tentu saja! Kami sangat menganjurkan Anda berkonsultasi secara bebas biaya terlebih dahulu via pesan WhatsApp untuk merinci tantangan pertumbuhan bisnis, target pasar, serta pilihan strategi terbaik yang paling menguntungkan budget operasional Anda."
  },
  {
    question: "Apakah akreditasi sertifikat ISO dari Sketsa Group diakui secara resmi?",
    answer: "Ya, seluruh sertifikat ISO yang diterbitkan melalui program kemitraan kami telah terakreditasi internasional oleh UAF (United Accreditation Foundation) dan IAF (International Accreditation Forum) yang diakui secara sah oleh seluruh Kementerian, lembaga BUMN, serta korporasi multinasional di Indonesia dan lebih dari 100 negara."
  },
  {
    question: "Bagaimana cara memverifikasi keaslian sertifikat ISO?",
    answer: "Setiap sertifikat resmi dilengkapi dengan kode QR unik yang mengarah langsung ke platform database UAF USA serta terdaftar di platform pencarian global IAF CertSearch untuk validasi keabsahan instan oleh klien atau auditor Anda di seluruh dunia."
  },
  {
    question: "Apakah proses Fast Track 5-14 hari kerja aman dan legal?",
    answer: "Sangat aman dan 100% legal. Akselerasi proses didasarkan pada kepatuhan peninjauan dokumen resmi yang terstruktur, metodologi audit yang efisien, dan pendampingan terarah dari tim ahli kami, tanpa memotong prosedur mutu yang dipersyaratkan."
  }
];

export const listTestimonial: TestimonialItem[] = [
  {
    name: "Owner Marfly Brand",
    role: "Klien Jasa Member Area",
    text: "Timnya nggak ngilang setelah selesai. Ada follow up, ada yang bisa ditanya. Beda sama yang lain.",
    stars: 5,
    initial: "M"
  },
  {
    name: "Mitra CSC Pekalongan",
    role: "Klien Jasa NIB & Legalitas",
    text: "Jujur tadinya mikir ribet dan mahal. Ternyata nggak. Prosesnya cepet, timnya responsif, dan hasilnya melebihi ekspektasi. Sekarang nggak perlu jelasin bisnis panjang lebar ke calon klien karena udah ada di website.",
    stars: 5,
    initial: "C"
  },
  {
    name: "Founder Nalar Artistik",
    role: "Klien Kelola Sosial Media",
    text: "Awalnya skeptis, tapi ternyata beneran dibantu dari awal. Website kita jadi lebih rapi dan klien baru langsung bisa nemu bisnis kita di Google. Recommended banget buat yang mau naik level.",
    stars: 5,
    initial: "N"
  },
  {
    name: "Asian Tiger Apparel",
    role: "Klien Toko E-Commerce",
    text: "Udah lama niat bikin website tapi selalu ditunda karena bingung mulai dari mana. Sketsa bantu dari konsultasi sampai jadi. Sekarang kelihatan lebih serius di mata klien. Worth it banget.",
    stars: 5,
    initial: "A"
  }
];

export const listPortfolio: PortfolioItem[] = [
  {
    id: "port-toranihouse",
    title: "ToraniHouse.id",
    subtitle: "Website Landing Page E-Commerce",
    url: "https://toranihouse.id",
    description: "Landing page e-commerce penjualan ikan laut segar premium. Dilengkapi form order otomatis, halaman ringkas ber-retensi tinggi, serta script pelacak kustom untuk optimasi iklan online.",
    tags: ["E-Commerce", "Responsive Web", "WhatsApp Checkout"],
    imgSrc: "/src/assets/images/toranihouse_mockup_1782017944496.jpg"
  },
  {
    id: "port-marfly-member",
    title: "member.marfly.id",
    subtitle: "Sistem Member Area & Afiliasi Autopilot",
    url: "https://member.marfly.id/member-area/login/",
    description: "Portal keanggotaan terenkripsi yang memungkinkan pendaftaran mitra reseller, penyebaran link afiliasi personal secara instan, pemantauan omzet komisi langsung, serta proteksi unduhan berkas materi promosi digital.",
    tags: ["Dashboard", "Member Area", "Affiliate System", "Responsive Web"],
    imgSrc: "/src/assets/images/marfly_web_mockup_1782017925926.jpg"
  },
  {
    id: "port-marfly-id",
    title: "marfly.id",
    subtitle: "Website Toko Online E-Commerce Premium",
    url: "https://marfly.id/",
    description: "Situs toko online e-commerce modern bertema minimalis futuristik untuk streetwear. Terintegrasi register member autopilot, auto-pembayaran instan, layout grid koleksi, dan kustom resolusi tinggi sesuai video demo YouTube di bawah.",
    tags: ["E-Commerce", "Responsive Web", "Member Area", "Creative Design"],
    imgSrc: "/src/assets/images/marfly_web_mockup_1782017925926.jpg",
    isVideoPortfolio: true,
    videoUrl: "/assets/demo.mp4",
    youtubeId: "U5-__zq6J3s"
  }
];

// Special Instagram Feed Portfolio item requested by user
export const instagramFeedPortfolio = {
  title: "Instagram Feed Desain - @sketsachinos [Portofolio Desain]",
  link: "https://www.instagram.com/p/DXtvp22k0z1/?utm_source=ig_web_copy_link&igsh=NTc4MTIwNjQ2YQ==",
  shortLink: "https://www.instagram.com/p/DXtvp22k0z1/",
  caption: "Pentingnya Menata Grid Instagram feed demi Memproyeksikan Kewibawaan & Keyakinan Membeli (Trust-Building) pada Calon Prospek Bisnis Anda.",
  likes: "1,248",
  comments: "84",
  imgSrc: "/src/assets/images/instagram_mockup_1782017906389.jpg"
};
