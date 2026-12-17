import type { ProfileData } from '@/types/portfolio';

export const profileData: ProfileData = {
  fullName: 'Dodi Rohaedi',
  creativeAlias: 'LYTHNESS',
  roleTitle: {
    id: 'Mahasiswa Teknik Informatika',
    en: 'Informatics Engineering Student',
  },
  headline: {
    id: 'Mahasiswa Teknik Informatika | Microsoft Office & Web Berbantuan AI',
    en: 'Informatics Engineering Student | Microsoft Office & AI-Assisted Web',
  },
  heroTagline: {
    id: 'Terbiasa di Microsoft Office dan membangun web mandiri dengan bantuan AI.',
    en: 'Comfortable with Microsoft Office and building independent websites with AI assistance.',
  },
  heroSummary: {
    id: 'Mahasiswa semester 5 Teknik Informatika di Universitas Sehati Indonesia, Kosambi, Karawang. Sehari-hari menggunakan Microsoft Word dan Excel, membangun web serta komunitas mandiri dengan bantuan AI, dan sedang memperdalam JavaScript, editing video, dan Figma.',
    en: '5th-semester Informatics Engineering student at Universitas Sehati Indonesia, Kosambi, Karawang. Experienced with Microsoft Word and Excel, building independent websites and communities with AI assistance, and currently learning JavaScript, video editing, and Figma.',
  },
  aboutParagraphs: [
    {
      id: 'Saya Dodi Rohaedi, lulusan SMAN 1 Banyusari (2024) yang saat ini menempuh semester 5 jurusan Teknik Informatika di Universitas Sehati Indonesia, Kosambi, Karawang.',
      en: 'I am Dodi Rohaedi, a 2024 graduate of SMAN 1 Banyusari currently in my 5th semester of Informatics Engineering at Universitas Sehati Indonesia, Kosambi, Karawang.',
    },
    {
      id: 'Di keseharian, saya terbiasa menggunakan Microsoft Office (Word dan Excel) serta memiliki pengalaman lapangan membantu bongkar muat dan pengiriman barang bersama armada Lalamove (Mei–September 2025).',
      en: 'I work comfortably with Microsoft Office (Word and Excel) and have hands-on field experience assisting with loading, unloading, and goods delivery with Lalamove (May–September 2025).',
    },
    {
      id: 'Untuk proyek digital, saya membangun dan mengelola beberapa website serta komunitas mandiri dengan alur kerja berbantuan AI (mulai dari konsep, revisi kode lokal, pengujian, hingga tayang). Saat ini saya juga aktif mempelajari JavaScript dasar, editing video, dan Figma. Untuk karya kreatif tertentu, saya memakai alias LYTHNESS.',
      en: 'On the digital side, I build and manage independent websites and online communities using an AI-assisted workflow—from concept, local edits, and testing through launch. I am also actively learning basic JavaScript, video editing, and Figma. For selected creative work, I use the alias LYTHNESS.',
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
      id: 'Unduh CV',
      en: 'Download CV',
    },
    unavailableNote: {
      id: 'CV PDF akan segera tersedia.',
      en: 'PDF CV will be available soon.',
    },
  },
  footerQuote: {
    id: 'Dibuat dengan jujur, rapi, dan siap berkembang.',
    en: 'Built honestly, cleanly, and ready to grow.',
  },
  siteMeta: {
    defaultTitle: {
      id: 'Dodi Rohaedi — Portofolio',
      en: 'Dodi Rohaedi — Portfolio',
    },
    defaultDescription: {
      id: 'Portofolio Dodi Rohaedi, mahasiswa Teknik Informatika semester 5 di Universitas Sehati Indonesia, Karawang. Terbiasa dengan Microsoft Office (Word, Excel), pengelolaan web berbantuan AI, dan komunitas digital.',
      en: 'Portfolio of Dodi Rohaedi, a 5th-semester Informatics Engineering student at Universitas Sehati Indonesia, Karawang. Familiar with Microsoft Office (Word, Excel), AI-assisted web projects, and online communities.',
    },
    ogImagePath: '/images/og-cover.png',
  },
};