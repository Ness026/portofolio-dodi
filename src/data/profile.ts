import type { ProfileData } from '@/types/portfolio';

export const profileData: ProfileData = {
  fullName: 'Dodi Rohaedi',
  creativeAlias: 'LYTHNESS',
  roleTitle: {
    id: 'Mahasiswa Teknik Informatika',
    en: 'Informatics Engineering Student',
  },
  headline: {
    id: 'Mahasiswa Teknik Informatika | Microsoft Office & Pengembangan Web Mandiri',
    en: 'Informatics Engineering Student | Microsoft Office & Independent Web Projects',
  },
  heroTagline: {
    id: 'Mewujudkan ide menjadi web yang rapi dan siap tayang, ditopang ketelitian administrasi serta pengalaman kerja lapangan.',
    en: 'Turning ideas into clean, live websites, backed by disciplined administration habits and hands-on field experience.',
  },
  heroSummary: {
    id: 'Mahasiswa semester 5 Teknik Informatika di Universitas Sehati Indonesia, Kosambi, Karawang. Terbiasa bekerja dengan Microsoft Word dan Excel, telah merilis beberapa proyek web serta komunitas digital yang aktif, dan terus memperdalam JavaScript, editing video, serta Figma.',
    en: '5th-semester Informatics Engineering student at Universitas Sehati Indonesia, Kosambi, Karawang. Comfortable working with Microsoft Word and Excel, experienced in taking independent websites and digital communities live, and steadily deepening my skills in JavaScript, video editing, and Figma.',
  },
  aboutParagraphs: [
    {
      id: 'Saya Dodi Rohaedi, lulusan SMAN 1 Banyusari (2024) yang kini menempuh semester 5 Teknik Informatika di Universitas Sehati Indonesia, Kosambi, Karawang. Buat saya, hasil kerja yang baik itu sederhana: rapi dilihat, jelas fungsinya, dan selesai sesuai rencana.',
      en: 'I am Dodi Rohaedi, a 2024 graduate of SMAN 1 Banyusari currently in my 5th semester of Informatics Engineering at Universitas Sehati Indonesia, Kosambi, Karawang. To me, good work is straightforward: clean to look at, clear in purpose, and delivered on schedule.',
    },
    {
      id: 'Di luar urusan layar, saya sudah akrab dengan ritme kerja lapangan dan pelayanan langsung. Saya pernah membantu bongkar muat serta pengantaran barang bersama armada Lalamove (Mei–September 2025) dan ikut menangani operasional harian di Toko Sayur Medan sekitar tiga bulan. Pengalaman ini melatih ketepatan waktu, tanggung jawab, dan komunikasi langsung, melengkapi kebiasaan kerja harian saya dengan Microsoft Word dan Excel.',
      en: 'Beyond the screen, I am comfortable with fast-paced field work and customer-facing routines. I assisted with loading, unloading, and goods delivery with Lalamove (May–September 2025) and supported daily store operations at Toko Sayur Medan for about three months. Those roles sharpened my punctuality, reliability, and communication, complementing my everyday use of Microsoft Word and Excel.',
    },
    {
      id: 'Di ranah digital, saya membangun dan mengelola situs web serta komunitas online dari nol sampai tayang menggunakan alur kerja modern berbantuan AI. Peran saya mencakup penyusunan konsep, perapian kode di lokal, pengujian tampilan, hingga rilis ke GitHub dan Vercel. Di waktu yang sama, saya terus mengasah JavaScript dasar, editing video, dan Figma agar makin mandiri di setiap tahap. Untuk proyek kreatif dan komunitas, saya menggunakan alias LYTHNESS.',
      en: 'On the digital side, I take independent websites and online communities from concept to launch using a modern AI-assisted workflow. My hands-on role covers planning, local code edits, testing, and deployment through GitHub and Vercel. Alongside that, I am actively building my foundation in JavaScript, video editing, and Figma so I can own more of the process directly. For selected creative and community work, I go by LYTHNESS.',
    },
  ],
  locationLabel: {
    id: 'Karawang, Jawa Barat',
    en: 'Karawang, West Java',
  },
  availabilityLabel: {
    id: 'Terbuka untuk kerja, magang & kolaborasi',
    en: 'Open to work, internships & collaborations',
  },
  profileImage: {
    src: '/images/profile/dodi-rohaedi.jpg',
    alt: {
      id: 'Foto resmi Dodi Rohaedi',
      en: 'Official portrait of Dodi Rohaedi',
    },
    isPlaceholder: false,
  },
  cv: {
    // Setelah CV PDF diletakkan di public/documents/dodi-rohaedi-cv.pdf, ubah available menjadi true.
    available: false,
    filePath: '/documents/dodi-rohaedi-cv.pdf',
    label: {
      id: 'Unduh CV (PDF)',
      en: 'Download CV (PDF)',
    },
    unavailableNote: {
      id: 'Tersedia langsung atas permintaan melalui email atau WhatsApp.',
      en: 'Available directly on request via email or WhatsApp.',
    },
  },
  footerQuote: {
    id: 'Kerja rapi, komunikasi jelas, dan terus bertumbuh.',
    en: 'Clean work, clear communication, and steady growth.',
  },
  siteMeta: {
    defaultTitle: {
      id: 'Dodi Rohaedi — Portofolio',
      en: 'Dodi Rohaedi — Portfolio',
    },
    defaultDescription: {
      id: 'Portofolio resmi Dodi Rohaedi, mahasiswa Teknik Informatika semester 5 di Universitas Sehati Indonesia, Karawang. Berpengalaman di Microsoft Office, kerja operasional, dan pengelolaan proyek web mandiri dari konsep hingga tayang.',
      en: 'Official portfolio of Dodi Rohaedi, a 5th-semester Informatics Engineering student at Universitas Sehati Indonesia, Karawang. Focused on Microsoft Office, operations, and taking independent web projects from concept to launch.',
    },
    ogImagePath: '/images/og-cover.png',
  },
};