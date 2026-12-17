import type { ContactChannel } from '@/types/portfolio';

/**
 * Kanal kontak resmi untuk lamaran kerja dan komunikasi profesional.
 */
export const contactChannels: readonly ContactChannel[] = [
  {
    id: 'email',
    icon: 'mail',
    label: 'Email',
    value: 'dodirohaedi6@gmail.com',
    href: 'mailto:dodirohaedi6@gmail.com',
    isPlaceholder: false,
    note: {
      id: 'Email utama untuk keperluan lamaran kerja, magang, maupun komunikasi resmi.',
      en: 'Primary email for job applications, internships, and official inquiries.',
    },
  },
  {
    id: 'whatsapp',
    icon: 'message-square',
    label: 'WhatsApp',
    value: '0858-8230-5047',
    href: 'https://wa.me/6285882305047',
    isPlaceholder: false,
    note: {
      id: 'Nomor WhatsApp aktif untuk respons cepat dan jadwal panggilan/wawancara.',
      en: 'Active WhatsApp number for quick responses and interview scheduling.',
    },
  },
  {
    id: 'linkedin',
    icon: 'briefcase',
    label: 'LinkedIn',
    value: 'linkedin.com/in/dodi-rohaedi-karawang',
    href: 'https://www.linkedin.com/in/dodi-rohaedi-karawang/',
    isPlaceholder: false,
    note: {
      id: 'Profil LinkedIn resmi dengan riwayat pendidikan, pengalaman, dan proyek.',
      en: 'Official LinkedIn profile with education, experience, and project details.',
    },
  },
  {
    id: 'github',
    icon: 'code',
    label: 'GitHub',
    value: 'github.com/Ness026',
    href: 'https://github.com/Ness026',
    isPlaceholder: false,
    note: {
      id: 'Akun GitHub tempat menyimpan repositori dan proyek web yang dikerjakan.',
      en: 'GitHub account hosting repositories and web projects.',
    },
  },
  {
    id: 'tiktok',
    icon: 'globe',
    label: 'TikTok',
    value: '@ness.senpai',
    href: 'https://tiktok.com/@ness.senpai',
    isPlaceholder: false,
    note: {
      id: 'Akun TikTok untuk konten kreatif dan aktivitas komunitas.',
      en: 'TikTok account for creative content and community activity.',
    },
  },
];

export const contactEmailConfig = {
  address: 'dodirohaedi6@gmail.com',
  formEndpoint: 'https://formspree.io/f/xbgykena',
};