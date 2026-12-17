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
      id: 'Pendiri & Pengelola Komunitas',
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
      id: 'Portal web dan komunitas kreator anime Indonesia yang aktif sejak Februari 2025, memuat jadwal tayang WIB, grafik rating, database seiyuu, dan aset editing.',
      en: 'An active Indonesian anime creator community and web portal since February 2025, featuring WIB schedules, rating charts, a seiyuu database, and editing assets.',
    },
    overview: {
      id: 'AMBANIMESQD adalah komunitas kreator dan media anime independen yang saya rintis sejak 8 Februari 2025. Situsnya dirancang sebagai satu pintu informasi bagi anggota di Discord dan WhatsApp—mulai dari jadwal tayang harian (WIB), grafik rating episode, direktori seiyuu, artikel panduan, hingga pustaka aset editing.',
      en: 'AMBANIMESQD is an independent anime media and creator community I started on February 8, 2025. The website serves as a single hub for Discord and WhatsApp members—bringing together daily WIB airing schedules, episode rating charts, a seiyuu directory, guide articles, and an editing asset library.',
    },
    objectives: [
      {
        id: 'Menyatukan informasi jadwal anime dan kebutuhan editing dalam satu situs yang cepat dan mudah dipahami.',
        en: 'Bring anime schedules and editing resources together in one clear, accessible website.',
      },
      {
        id: 'Menjaga ruang diskusi anime dan mabar tetap tertib, aktif, serta ramah bagi anggota baru.',
        en: 'Keep anime discussions and gaming hangouts organized, active, and welcoming for newcomers.',
      },
      {
        id: 'Mengurangi kerja manual lewat pemanfaatan bot Discord dan halaman web yang terstruktur.',
        en: 'Cut down repetitive admin work through Discord automation and structured web pages.',
      },
    ],
    features: [
      {
        id: 'Jadwal tayang anime harian (WIB), grafik rating episode, dan direktori profil seiyuu.',
        en: 'Daily anime airing schedule (WIB), episode rating charts, and seiyuu profile directory.',
      },
      {
        id: 'Editorial Studio langsung di browser (12 template & 10 tema) untuk menyusun poster daftar karakter.',
        en: 'Browser-based Editorial Studio (12 templates & 10 themes) for creating character list posters.',
      },
      {
        id: 'Artikel panduan, etalase karya kreator, kartu anggota, serta pustaka aset editing siap pakai.',
        en: 'Guide articles, creator showcase, member cards, and a ready-to-use editing asset library.',
      },
    ],
    contributions: [
      {
        id: 'Merintis dan mengelola aktivitas komunitas harian, aturan server Discord, serta grup WhatsApp resmi.',
        en: 'Launched and managed daily community operations, Discord server rules, and the official WhatsApp group.',
      },
      {
        id: 'Memimpin alur pembuatan web dari konsep struktur, penyuntingan lokal, pengujian fitur, hingga rilis ke domain publik.',
        en: 'Led the web workflow from structural planning and local edits to testing and live deployment on a custom domain.',
      },
      {
        id: 'Mengatur jadwal publikasi dan promosi lintas konten di TikTok (#ambanimesqd).',
        en: 'Coordinated content publishing and community promotion on TikTok (#ambanimesqd).',
      },
    ],
    technologies: {
      confirmed: [
        { id: 'Pengelolaan Web & Rilis Mandiri (AI-Assisted)', en: 'Independent Web Delivery (AI-Assisted)' },
        { id: 'Manajemen Komunitas Discord & WhatsApp', en: 'Discord & WhatsApp Community Management' },
        { id: 'Konten & Publikasi TikTok', en: 'TikTok Content & Publishing' },
      ],
      editableNote: {
        id: 'Dikembangkan melalui alur kerja modern berbantuan AI—seluruh konsep, revisi lokal, pengujian, dan pengelolaan tayang ditangani mandiri.',
        en: 'Built with a modern AI-assisted workflow—concept, local revisions, testing, and ongoing publishing are handled independently.',
      },
    },
    credibilityNote: {
      id: 'Inisiatif komunitas mandiri yang dikelola konsisten di luar kegiatan akademik dan pekerjaan formal.',
      en: 'An independent community initiative maintained outside formal employment and coursework.',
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
      id: 'Pengembang & Penata Halaman Web',
      en: 'Web Builder & Layout Lead',
    },
    projectTypeLabel: {
      id: 'Proyek Website Usaha',
      en: 'Local Business Website',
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
      id: 'Website katalog dan pemesanan jasa hias serta sewa box seserahan untuk area Gempol, Banyusari, Karawang—dirancang nyaman di layar ponsel.',
      en: 'A mobile-friendly catalog and booking page for seserahan styling and box rentals serving Gempol, Banyusari, Karawang.',
    },
    overview: {
      id: 'Halaman ini dibangun untuk membantu usaha lokal jasa hias seserahan dan bingkai mahar tampil lebih meyakinkan di mata calon pelanggan. Seluruh info penting—mulai dari katalog visual, pilihan layanan, alamat studio di Jayamukti, Banyusari, Karawang, hingga tombol konsultasi WhatsApp—dirangkum dalam satu alur baca yang ringan.',
      en: 'Built to give a local seserahan styling and dowry-frame rental service a sharper, more trustworthy online presence. Key details—lookbook photos, service options, the studio address in Jayamukti, Banyusari, Karawang, and direct WhatsApp inquiries—sit inside one lightweight browsing flow.',
    },
    objectives: [
      {
        id: 'Menyajikan katalog layanan dan contoh hasil rangkaian secara rapi agar pelanggan cepat yakin sebelum bertanya.',
        en: 'Present services and sample arrangements cleanly so prospective clients can decide with confidence.',
      },
      {
        id: 'Menjaga kenyamanan baca dan proporsi tampilan saat dibuka dari ponsel pelanggan maupun layar laptop.',
        en: 'Ensure smooth readability and balanced layout across both mobile phones and desktop screens.',
      },
      {
        id: 'Memangkas langkah calon pembeli untuk mengecek ketersediaan tanggal dan harga lewat WhatsApp.',
        en: 'Shorten the path for customers checking dates and pricing over WhatsApp.',
      },
    ],
    features: [
      {
        id: 'Rincian layanan sewa box acrylic & tray, jasa hias custom floral, dan wilayah jangkauan pengantaran.',
        en: 'Clear breakdown of acrylic & tray rentals, custom floral styling, and delivery coverage.',
      },
      {
        id: 'Galeri lookbook (The Archive) untuk memamerkan contoh hasil dekorasi seserahan secara visual.',
        en: 'Visual lookbook gallery (The Archive) showcasing completed seserahan arrangements.',
      },
      {
        id: 'Informasi lokasi studio, tautan Instagram (@seserahan.bykalandra), dan akses langsung ke WhatsApp admin.',
        en: 'Studio address details, Instagram link (@seserahan.bykalandra), and direct WhatsApp contact.',
      },
    ],
    contributions: [
      {
        id: 'Menyusun alur informasi, teks promosi yang jelas, dan penataan halaman responsif hingga tayang di Vercel.',
        en: 'Structured the page flow, clear copywriting, and responsive layout through Vercel deployment.',
      },
      {
        id: 'Menyesuaikan jarak elemen dan ukuran visual agar katalog tetap nyaman diakses dari ponsel.',
        en: 'Tuned spacing and visual sizing so the catalog stays comfortable to browse on mobile.',
      },
    ],
    technologies: {
      confirmed: [
        { id: 'Tata Letak Web Responsif (AI-Assisted)', en: 'Responsive Web Layout (AI-Assisted)' },
        { id: 'Rilis & Hosting Vercel', en: 'Vercel Deployment & Hosting' },
      ],
      editableNote: {
        id: 'Dibangun melalui alur kerja berbantuan AI, lalu diuji dan dirapikan secara mandiri sebelum dipublikasikan.',
        en: 'Built using an AI-assisted workflow, then reviewed and tested independently before going live.',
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
      id: 'Ruang web pribadi bergaya atelier yang memadukan tautan sosial, eksperimen visual, jam WIB, fitur kirim surat, dan pemutar musik.',
      en: 'An atelier-inspired personal web space combining social links, visual experiments, a WIB clock, a letter feature, and a music player.',
    },
    overview: {
      id: 'LYTHNESS adalah halaman personal sekunder tempat saya mengasah kepekaan visual, komposisi antarmuka, dan alur interaksi ringan dalam format situs sungguhan. Untuk seluruh keperluan lamaran kerja, administrasi, dan identitas resmi, saya tetap menggunakan nama lengkap Dodi Rohaedi.',
      en: 'LYTHNESS is a secondary personal space where I sharpen my visual eye, interface layout, and lightweight interactions inside a live website. All job applications, documents, and official communications remain under my legal name, Dodi Rohaedi.',
    },
    objectives: [
      {
        id: 'Menghadirkan satu halaman personal yang menyatukan profil singkat dan seluruh tautan sosial secara berkarakter.',
        en: 'Create one distinctive personal hub gathering a short profile and active social links.',
      },
      {
        id: 'Mengasah insting tata letak, tipografi, dan detail interaksi kecil melalui proyek yang aktif dipakai.',
        en: 'Practice layout rhythm, typography, and subtle UI interactions on a real live page.',
      },
    ],
    features: [
      {
        id: 'Tampilan profil pribadi dan direktori tautan kanal sosial yang tertata rapi.',
        en: 'Personal profile section and neatly organized social channel directory.',
      },
      {
        id: 'Jam analog & digital WIB, indikator status aktivitas, fitur kirim surat interaktif, serta pemutar musik.',
        en: 'Analog & digital WIB clock, activity status indicator, interactive letter box, and music player.',
      },
    ],
    contributions: [
      {
        id: 'Menentukan arah visual, menyusun konten, serta memelihara pembaruan halaman hingga tayang stabil.',
        en: 'Directed the visual tone, curated the content, and maintained updates to keep the page live.',
      },
    ],
    technologies: {
      confirmed: [
        { id: 'Konsep Visual & Tata Letak', en: 'Visual Direction & Layout' },
        { id: 'Pengembangan Web Mandiri (AI-Assisted)', en: 'Independent Web Building (AI-Assisted)' },
      ],
      editableNote: {
        id: 'Ruang eksplorasi pribadi untuk terus mengasah kepekaan visual dan pengalaman antarmuka.',
        en: 'A personal sandbox for continuously refining visual taste and interface feel.',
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