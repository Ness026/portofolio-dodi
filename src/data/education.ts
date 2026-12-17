import type { EducationItem } from '@/types/portfolio';

export const educationData: readonly EducationItem[] = [
  {
    id: 'universitas-sehati-indonesia',
    isPlaceholder: false,
    institution: {
      id: 'Universitas Sehati Indonesia',
      en: 'Universitas Sehati Indonesia',
    },
    degree: {
      id: 'S1 — Sedang Berjalan (Semester 5)',
      en: "Bachelor's Degree — Ongoing (5th Semester)",
    },
    major: {
      id: 'Teknik Informatika',
      en: 'Informatics Engineering',
    },
    startYear: '2024',
    graduationYear: 'Sekarang',
    description: {
      id: 'Lokasi: Kosambi, Karawang, Jawa Barat. Saat ini aktif menempuh semester 5 dan terbuka untuk kerja magang, paruh waktu, maupun pekerjaan yang tidak mengganggu jadwal kuliah.',
      en: 'Location: Kosambi, Karawang, West Java. Currently in the 5th semester and open to internships, part-time roles, or flexible work opportunities.',
    },
  },
  {
    id: 'sman-1-banyusari',
    isPlaceholder: false,
    institution: {
      id: 'SMAN 1 Banyusari',
      en: 'SMAN 1 Banyusari',
    },
    degree: {
      id: 'SMA',
      en: 'Senior High School',
    },
    major: {
      id: 'Pendidikan Menengah Atas',
      en: 'General High School',
    },
    startYear: '2021',
    graduationYear: '2024',
    description: {
      id: 'Lulus tahun 2024 di Banyusari, Karawang, Jawa Barat.',
      en: 'Graduated in 2024 in Banyusari, Karawang, West Java.',
    },
  },
];