import type { SkillGroup } from '@/types/portfolio';

export const skillsData: readonly SkillGroup[] = [
  {
    id: 'office-admin',
    icon: 'layout',
    title: {
      id: 'Microsoft Office & Administrasi',
      en: 'Microsoft Office & Administration',
    },
    items: [
      { id: 'Microsoft Word', en: 'Microsoft Word' },
      { id: 'Microsoft Excel', en: 'Microsoft Excel' },
      { id: 'Pengolahan & Kerapian Dokumen', en: 'Document Formatting & Organization' },
      { id: 'Input & Rekap Data Dasar', en: 'Basic Data Entry & Tracking' },
    ],
  },
  {
    id: 'ai-assisted-web',
    icon: 'code',
    title: {
      id: 'Pembuatan Web Berbantuan AI',
      en: 'AI-Assisted Web Building',
    },
    items: [
      { id: 'Perancangan Struktur & Isi Web', en: 'Website Structure & Content Planning' },
      { id: 'Revisi Kode Lokal dengan Bantuan AI', en: 'AI-Assisted Local Code Editing' },
      { id: 'Pengecekan Error & Uji Tampilan (Localhost)', en: 'Basic Debugging & Local Testing' },
      { id: 'Deployment Website (Vercel / Domain)', en: 'Website Deployment (Vercel / Domain)' },
    ],
  },
  {
    id: 'community-social',
    icon: 'users',
    title: {
      id: 'Komunitas & Media Sosial',
      en: 'Community & Social Media',
    },
    items: [
      { id: 'Administrasi Server Discord', en: 'Discord Server Administration' },
      { id: 'Pengelolaan Grup WhatsApp', en: 'WhatsApp Group Management' },
      { id: 'Publikasi Konten & Promosi TikTok', en: 'TikTok Content & Promotion' },
      { id: 'Pengelolaan Bot Komunitas Dasar', en: 'Basic Community Bot Operations' },
    ],
  },
  {
    id: 'currently-learning',
    icon: 'palette',
    title: {
      id: 'Sedang Dipelajari',
      en: 'Currently Learning',
    },
    items: [
      { id: 'JavaScript (Dasar)', en: 'JavaScript (Basics)' },
      { id: 'Editing Video', en: 'Video Editing' },
      { id: 'Figma (Dasar Desain UI)', en: 'Figma (UI Design Basics)' },
    ],
  },
];