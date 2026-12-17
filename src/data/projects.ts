import type { ProjectItem } from '@/types/portfolio';

export const projectsData: readonly ProjectItem[] = [
  {
    slug: 'ambanimesqd',
    indexLabel: '01',
    title: 'AMBANIMESQD',
    categoryKey: 'community',
    categoryLabel: {
      id: 'Komunitas & Portal Web',
      en: 'Community & Web Portal',
    },
    yearLabel: '2025 — Sekarang',
    roleLabel: {
      id: 'Inisiator & Pengelola Komunitas',
      en: 'Founder & Community Manager',
    },
    projectTypeLabel: {
      id: 'Proyek Mandiri',
      en: 'Independent Project',
    },
    liveUrl: 'https://ambanimesqd.my.id/',
    previewImage: {
      src: '/images/projects/ambanimesqd-preview.jpg',
      alt: {
        id: 'Tangkapan layar asli website portal komunitas AMBANIMESQD',
        en: 'Screenshot of the AMBANIMESQD community portal website',
      },
      isPlaceholder: false,
    },
    shortDescription: {
      id: 'Portal web dan komunitas kreator anime Indonesia yang berdiri sejak Februari 2025 — memuat jadwal tayang WIB, grafik rating episode, database seiyuu, serta ruang kolaborasi anggota.',
      en: 'An Indonesian anime creator community and web portal established in February 2025, featuring WIB airing schedules, episode rating charts, a seiyuu database, and collaboration spaces.',
    },
    overview: {
      id: 'AMBANIMESQD adalah komunitas kreator dan media anime independen yang saya dirikan pada 8 Februari 2025. Website ini dibangun dengan bantuan AI untuk merangkum jadwal tayang anime (WIB), grafik rating episode, database seiyuu, artikel panduan, serta pustaka aset editing bagi anggota di Discord dan WhatsApp.',
      en: 'AMBANIMESQD is an independent anime media and creator community I started on February 8, 2025. Built with AI assistance, the website gathers WIB airing schedules, episode rating charts, a seiyuu database, guide articles, and an editing asset library for Discord and WhatsApp members.',
    },
    objectives: [
      {
        id: 'Menyediakan pusat informasi jadwal anime dan aset editing yang mudah diakses anggota.',
        en: 'Provide an accessible hub for anime schedules and editing resources.',
      },
      {
        id: 'Membangun komunitas diskusi anime dan mabar yang tertib dan ramah bagi pemula.',
        en: 'Maintain a welcoming, well-moderated space for anime discussions and gaming.',
      },
      {
        id: 'Memanfaatkan bot Discord dan web sederhana untuk meringankan pengelolaan rutin.',
        en: 'Use basic Discord bots and a simple website to streamline daily operations.',
      },
    ],
    features: [
      {
        id: 'Jadwal tayang anime harian (WIB), grafik rating episode, dan direktori profil seiyuu.',
        en: 'Daily anime airing schedule (WIB), episode rating charts, and seiyuu directory.',
      },
      {
        id: 'Editorial Studio di browser (12 template & 10 tema) untuk membuat poster daftar karakter.',
        en: 'Browser-based Editorial Studio (12 templates & 10 themes) for composing character posters.',
      },
      {
        id: 'Direktori artikel panduan, etalase karya kreator, kartu anggota, dan pustaka aset editing.',
        en: 'Guide articles, creator showcase, member cards, and editing asset library.',
      },
    ],
    contributions: [
      {
        id: 'Mengelola komunitas harian, aturan server Discord, dan grup WhatsApp resmi.',
        en: 'Managed daily community activity, Discord server rules, and the WhatsApp group.',
      },
      {
        id: 'Merancang konsep, menyunting kode lokal, menguji, dan menayangkan website dengan bantuan AI.',
        en: 'Planned the layout, edited local code, tested, and deployed the site with AI assistance.',
      },
      {
        id: 'Mengatur publikasi konten dan promosi di TikTok (#ambanimesqd).',
        en: 'Handled content publishing and promotion on TikTok (#ambanimesqd).',
      },
    ],
    technologies: {
      confirmed: [
        { id: 'Pembuatan Web Berbantuan AI', en: 'AI-Assisted Web Building' },
        { id: 'Pengelolaan Discord & WhatsApp', en: 'Discord & WhatsApp Management' },
        { id: 'Konten & Promosi TikTok', en: 'TikTok Content & Promotion' },
      ],
      editableNote: {
        id: 'Dikembangkan dengan alur kerja berbantuan AI (konsep, revisi, uji lokal, dan publikasi dikelola mandiri).',
        en: 'Built using an AI-assisted workflow with concept, local edits, testing, and deployment handled independently.',
      },
    },
    credibilityNote: {
      id: 'Merupakan proyek komunitas mandiri di luar pekerjaan formal.',
      en: 'Independent community project outside of formal employment.',
    },
  },
  {
    slug: 'seserahan-by-kalandra',
    indexLabel: '02',
    title: 'Seserahan by Kalandra',
    categoryKey: 'business',
    categoryLabel: {
      id: 'Website Bisnis Lokal',
      en: 'Local Business Website',
    },
    yearLabel: '2026',
    roleLabel: {
      id: 'Pembuat & Penata Halaman Web',
      en: 'Web Builder & Page Layout',
    },
    projectTypeLabel: {
      id: 'Proyek Website Usaha',
      en: 'Small Business Website Project',
    },
    liveUrl: 'https://seserahan-kalandra.vercel.app/',
    previewImage: {
      src: '/images/projects/seserahan-kalandra-preview.jpg',
      alt: {
        id: 'Tangkapan layar mobile website Seserahan by Kalandra',
        en: 'Mobile screenshot of the Seserahan by Kalandra website',
      },
      isPlaceholder: false,
    },
    shortDescription: {
      id: 'Halaman katalog dan pemesanan jasa hias serta sewa box seserahan untuk area Gempol, Banyusari, Karawang dan sekitarnya.',
      en: 'A catalog and inquiry page for seserahan decoration and box rental services covering Gempol, Banyusari, Karawang, and nearby areas.',
    },
    overview: {
      id: 'Website ini dibuat dengan bantuan AI untuk membantu usaha jasa hias dan sewa box seserahan serta bingkai mahar menampilkan katalog visual, daftar layanan, lokasi studio di Jayamukti, Banyusari, Karawang, dan jalur pemesanan lewat WhatsApp.',
      en: 'Built with AI assistance to help a local seserahan styling and dowry-frame rental service present its lookbook, services, studio location in Jayamukti, Banyusari, Karawang, and WhatsApp inquiry flow.',
    },
    objectives: [
      {
        id: 'Menampilkan layanan sewa box dan jasa hias secara rapi agar mudah dibaca calon pelanggan.',
        en: 'Present box rental and styling services clearly for prospective customers.',
      },
      {
        id: 'Memastikan halaman tetap nyaman dibuka lewat ponsel maupun laptop.',
        en: 'Keep the page easy to browse on both mobile phones and desktops.',
      },
      {
        id: 'Mempermudah pelanggan menanyakan harga dan jadwal lewat WhatsApp.',
        en: 'Make it simple for customers to ask about pricing and dates via WhatsApp.',
      },
    ],
    features: [
      {
        id: 'Ringkasan layanan sewa box acrylic & tray, jasa hias custom floral, dan jangkauan area.',
        en: 'Overview of acrylic & tray rentals, custom floral styling, and service coverage.',
      },
      {
        id: 'Galeri lookbook untuk menampilkan contoh rangkaian seserahan (The Archive).',
        en: 'Lookbook gallery showcasing example seserahan arrangements (The Archive).',
      },
      {
        id: 'Informasi lokasi studio, tautan Instagram (@seserahan.bykalandra), dan WhatsApp admin.',
        en: 'Studio location details, Instagram (@seserahan.bykalandra), and WhatsApp contact.',
      },
    ],
    contributions: [
      {
        id: 'Menyusun struktur halaman, teks informasi, dan publikasi ke Vercel dengan bantuan AI.',
        en: 'Organized page structure, copy, and Vercel deployment with AI assistance.',
      },
      {
        id: 'Menyesuaikan tata letak visual agar tampilan tetap rapi di layar ponsel.',
        en: 'Adjusted layout spacing so the site stays clean on mobile screens.',
      },
    ],
    technologies: {
      confirmed: [
        { id: 'Pembuatan Web Berbantuan AI', en: 'AI-Assisted Web Building' },
        { id: 'Deployment Vercel', en: 'Vercel Deployment' },
      ],
      editableNote: {
        id: 'Dibangun dengan alur kerja berbantuan AI dan diuji mandiri sebelum tayang.',
        en: 'Built using an AI-assisted workflow and tested independently before launch.',
      },
    },
  },
  {
    slug: 'lythness',
    indexLabel: '03',
    title: 'LYTHNESS',
    categoryKey: 'personal',
    categoryLabel: {
      id: 'Halaman Pribadi Kreatif',
      en: 'Creative Personal Page',
    },
    yearLabel: '2025 — Sekarang',
    roleLabel: {
      id: 'Kreator & Pengelola Halaman',
      en: 'Creator & Page Maintainer',
    },
    projectTypeLabel: {
      id: 'Eksplorasi Pribadi',
      en: 'Personal Exploration',
    },
    liveUrl: 'https://lythness.devs.surf/',
    previewImage: {
      src: '/images/projects/lythness-preview.jpg',
      alt: {
        id: 'Tangkapan layar asli halaman pribadi kreatif LYTHNESS',
        en: 'Screenshot of the LYTHNESS creative personal page',
      },
      isPlaceholder: false,
    },
    shortDescription: {
      id: 'Ruang web pribadi bergaya atelier untuk menampilkan minat kreatif, tautan media sosial, dan eksperimen antarmuka ringan.',
      en: 'A personal atelier-style web space sharing creative interests, social links, and lightweight interface experiments.',
    },
    overview: {
      id: 'LYTHNESS adalah halaman personal sekunder untuk bereksperimen dengan konsep visual dan tata letak kreatif. Untuk seluruh keperluan lamaran kerja dan dokumen resmi, saya tetap menggunakan nama lengkap Dodi Rohaedi.',
      en: 'LYTHNESS is a secondary personal page used to experiment with visual concepts and creative layouts. All job applications and official records use my legal name, Dodi Rohaedi.',
    },
    objectives: [
      {
        id: 'Menyediakan wadah sederhana untuk mengumpulkan tautan sosial dan minat pribadi.',
        en: 'Create a simple hub for social links and personal interests.',
      },
      {
        id: 'Belajar menata nuansa visual dan interaksi ringan melalui proyek nyata.',
        en: 'Practice visual direction and lightweight interactions through a live page.',
      },
    ],
    features: [
      {
        id: 'Halaman profil pribadi dan direktori tautan kanal sosial.',
        en: 'Personal profile view and social channel directory.',
      },
      {
        id: 'Tampilan jam analog & digital WIB, status aktivitas, fitur kirim surat, dan pemutar musik.',
        en: 'Analog & digital WIB clock, activity status, letter feature, and music player.',
      },
    ],
    contributions: [
      {
        id: 'Menentukan konsep visual, isi halaman, dan memelihara situs dengan bantuan AI.',
        en: 'Defined the visual concept, content, and site maintenance with AI assistance.',
      },
    ],
    technologies: {
      confirmed: [
        { id: 'Pembuatan Web Berbantuan AI', en: 'AI-Assisted Web Building' },
        { id: 'Tata Letak & Konsep Visual', en: 'Layout & Visual Concept' },
      ],
      editableNote: {
        id: 'Halaman pribadi sebagai ruang belajar dan eksplorasi kreatif.',
        en: 'Personal sandbox for learning and creative exploration.',
      },
    },
    credibilityNote: {
      id: 'LYTHNESS adalah alias kreatif sekunder. Identitas resmi lamaran kerja tetap Dodi Rohaedi.',
      en: 'LYTHNESS is a secondary creative alias. Official applications remain under Dodi Rohaedi.',
    },
  },
];

export function getProjectBySlug(slug: string | undefined): ProjectItem | undefined {
  return projectsData.find((project) => project.slug === slug);
}