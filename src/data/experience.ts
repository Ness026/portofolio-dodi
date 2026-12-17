import type { ExperienceItem } from '@/types/portfolio';

export const experienceData: readonly ExperienceItem[] = [
  {
    id: 'lalamove-helper-2025',
    role: {
      id: 'Asisten Bongkar Muat & Pengiriman (Lepas)',
      en: 'Loading, Unloading & Delivery Assistant (Casual)',
    },
    organizationType: {
      id: 'Membantu Operasional Armada Lalamove',
      en: 'Assisting Family Lalamove Delivery Operations',
    },
    period: {
      id: 'Mei 2025 — September 2025',
      en: 'May 2025 — September 2025',
    },
    summary: {
      id: 'Membantu saudara dalam operasional pengiriman barang harian menggunakan armada Lalamove, mulai dari bongkar muat hingga pendampingan di lokasi tujuan.',
      en: 'Assisted a family member with daily goods delivery operations using Lalamove, covering loading, unloading, and on-site drop-offs.',
    },
    responsibilities: [
      {
        id: 'Membantu proses bongkar dan muat barang di titik penjemputan maupun tujuan.',
        en: 'Assisted with loading and unloading goods at pickup and drop-off points.',
      },
      {
        id: 'Ikut menata muatan agar rapi dan aman selama perjalanan.',
        en: 'Helped arrange cargo safely and neatly during transit.',
      },
      {
        id: 'Mendampingi pengemudi dalam koordinasi sederhana saat serah terima barang.',
        en: 'Supported basic coordination with the driver during item handovers.',
      },
    ],
    note: {
      id: 'Pengalaman lapangan lepas (membantu keluarga), bukan karyawan tetap.',
      en: 'Casual hands-on experience (assisting family), not formal full-time employment.',
    },
  },
  {
    id: 'independent-community-project',
    role: {
      id: 'Pengelola Komunitas & Proyek Web Mandiri',
      en: 'Community & Independent Web Project Manager',
    },
    organizationType: {
      id: 'Inisiatif Mandiri (AMBANIMESQD)',
      en: 'Independent Initiative (AMBANIMESQD)',
    },
    period: {
      id: 'Februari 2025 — Sekarang',
      en: 'February 2025 — Present',
    },
    summary: {
      id: 'Membangun dan mengelola komunitas kreator anime serta situs portal informasi secara mandiri menggunakan alur kerja berbantuan AI.',
      en: 'Built and manage an anime creator community and web portal independently using an AI-assisted workflow.',
    },
    responsibilities: [
      {
        id: 'Mengelola aktivitas harian, aturan, dan anggota di server Discord serta grup WhatsApp.',
        en: 'Managed daily activity, guidelines, and members across Discord and WhatsApp.',
      },
      {
        id: 'Merancang struktur, memperbarui konten, dan menayangkan website dengan bantuan AI.',
        en: 'Planned structure, updated content, and deployed the website with AI assistance.',
      },
      {
        id: 'Membuat publikasi visual sederhana dan materi promosi konten untuk TikTok.',
        en: 'Created simple visual posts and promotional content for TikTok.',
      },
      {
        id: 'Mengoperasikan bot Discord dasar untuk membantu kebutuhan rutin komunitas.',
        en: 'Maintained basic Discord bots to support everyday community tasks.',
      },
    ],
    note: {
      id: 'Proyek mandiri / non-formal yang dijalankan di luar jadwal kuliah.',
      en: 'Independent, self-initiated project managed outside of class hours.',
    },
  },
];