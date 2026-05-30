import type {
  StatItem,
  ServiceItem,
  FounderProfile,
  Testimonial,
  ClientLogo,
  NavLink,
} from '@/types';

// ─── Navigation ──────────────────────────────────────────────────────────────

export const NAV_LINKS: NavLink[] = [
  { label: 'Tentang Kami', href: '#tentang' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Klien', href: '#kepercayaan' },
  { label: 'Kontak', href: '#kontak' },
];

// ─── Site Config ─────────────────────────────────────────────────────────────

export const SITE_CONFIG = {
  name: 'Langkah Maju Konsultan',
  tagline: 'SDM yang Kuat, Bisnis yang Tumbuh.',
  description:
    'Kami membantu perusahaan Anda membangun sistem HR yang efektif, terukur, dan berkelanjutan.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://langkahmajukonsultan.id',
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '628xxxxxxxxxx',
  email: 'halo@langkahmaju.id',
  phone: '(031) 1234-5678',
  address: 'Jl. Diponegoro No. 123, Surabaya, Jawa Timur 60241',
  operationalHours: 'Senin–Jumat, 09.00–17.00 WIB',
  linkedin: 'https://linkedin.com/company/langkah-maju-konsultan',
  instagram: 'https://instagram.com/langkahmaju.konsultan',
} as const;

// ─── Stats ───────────────────────────────────────────────────────────────────

export const STATS: StatItem[] = [
  { value: '25+', label: 'Tahun pengalaman gabungan', icon: 'Award' },
  { value: '60+', label: 'Perusahaan klien', icon: 'Building2' },
  { value: '500+', label: 'Karyawan yang telah dilatih', icon: 'Users' },
  { value: 'Jawa Timur', label: 'Wilayah layanan utama', icon: 'MapPin' },
];

// ─── Founders ────────────────────────────────────────────────────────────────

export const FOUNDERS: FounderProfile[] = [
  {
    id: 'bambang',
    name: 'Bambang Setiawan',
    credentials: 'MM, CHRP',
    position: 'Co-founder & Senior Consultant',
    bio: '15+ tahun di bidang Human Capital, sebelumnya HR Director di dua perusahaan multinasional di sektor manufaktur dan FMCG.',
    imageSrc: '/images/founders/founder-bambang.webp',
    imageAlt: 'Bambang Setiawan, Co-founder Langkah Maju Konsultan',
  },
  {
    id: 'linda',
    name: 'Linda Hapsari',
    credentials: 'MM, CHRM',
    position: 'Co-founder & Lead Consultant',
    bio: '12+ tahun pengalaman di HR konsultansi, fokus pada penyusunan SOP, KPI design, dan organizational restructuring.',
    imageSrc: '/images/founders/founder-linda.webp',
    imageAlt: 'Linda Hapsari, Co-founder Langkah Maju Konsultan',
  },
];

// ─── Services ────────────────────────────────────────────────────────────────

export const SERVICES: ServiceItem[] = [
  {
    id: 'rekrutmen',
    icon: 'UserPlus',
    title: 'Rekrutmen & Seleksi Manajemen',
    description:
      'Membantu menemukan kandidat level manajerial yang tepat melalui proses asesmen berbasis kompetensi.',
  },
  {
    id: 'pelatihan',
    icon: 'GraduationCap',
    title: 'Pelatihan & Workshop SDM',
    description:
      'Program pengembangan karyawan yang dirancang khusus sesuai kebutuhan dan tantangan bisnis Anda.',
  },
  {
    id: 'sop-kpi',
    icon: 'ClipboardCheck',
    title: 'Penyusunan SOP HR & KPI',
    description:
      'Struktur HR dan indikator kinerja yang jelas, terukur, dan selaras dengan target organisasi.',
  },
  {
    id: 'struktur-org',
    icon: 'Network',
    title: 'Konsultasi Struktur Organisasi',
    description:
      'Mendesain ulang struktur untuk efisiensi operasional dan kesiapan pertumbuhan perusahaan.',
  },
  {
    id: 'assessment',
    icon: 'BarChart3',
    title: 'Assessment Karyawan',
    description:
      'Evaluasi kompetensi komprehensif untuk pengembangan karier dan keputusan promosi internal.',
  },
];

// ─── Testimonials ─────────────────────────────────────────────────────────────

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'andi',
    quote:
      'Tim Langkah Maju sangat membantu kami menyusun struktur HR yang sebelumnya berantakan. Sekarang proses rekrutmen, evaluasi, dan training jauh lebih terorganisir.',
    authorName: 'Andi Pratama',
    authorTitle: 'HR Manager',
    authorCompany: 'PT Manufaktur Sejahtera',
    initials: 'AP',
  },
  {
    id: 'sri',
    quote:
      'Pendekatan mereka sangat praktis dan tidak teoretis. Rekomendasi yang diberikan benar-benar bisa dijalankan oleh tim kami tanpa harus mengeluarkan biaya besar.',
    authorName: 'Sri Wahyuni',
    authorTitle: 'Direktur',
    authorCompany: 'PT Daya Pangan Indonesia',
    initials: 'SW',
  },
  {
    id: 'hendro',
    quote:
      'Konsultasi mereka mengubah cara kami melihat HR — bukan sekadar urusan administratif, tapi pondasi pertumbuhan perusahaan.',
    authorName: 'Hendro Wijaya',
    authorTitle: 'Owner',
    authorCompany: 'PT Sinar Konstruksi',
    initials: 'HW',
  },
];

// ─── Client Logos ─────────────────────────────────────────────────────────────

export const CLIENT_LOGOS: ClientLogo[] = [
  {
    id: 'manufaktur-sejahtera',
    name: 'PT Manufaktur Sejahtera',
    src: '/images/clients/pt-manufaktur-sejahtera.svg',
    alt: 'Logo PT Manufaktur Sejahtera, klien Langkah Maju Konsultan',
  },
  {
    id: 'sumber-energi',
    name: 'PT Sumber Energi Nusantara',
    src: '/images/clients/pt-sumber-energi-nusantara.svg',
    alt: 'Logo PT Sumber Energi Nusantara, klien Langkah Maju Konsultan',
  },
  {
    id: 'daya-pangan',
    name: 'PT Daya Pangan Indonesia',
    src: '/images/clients/pt-daya-pangan-indonesia.svg',
    alt: 'Logo PT Daya Pangan Indonesia, klien Langkah Maju Konsultan',
  },
  {
    id: 'sinar-konstruksi',
    name: 'PT Sinar Konstruksi',
    src: '/images/clients/pt-sinar-konstruksi.svg',
    alt: 'Logo PT Sinar Konstruksi, klien Langkah Maju Konsultan',
  },
  {
    id: 'asia-logistik',
    name: 'PT Asia Logistik Prima',
    src: '/images/clients/pt-asia-logistik-prima.svg',
    alt: 'Logo PT Asia Logistik Prima, klien Langkah Maju Konsultan',
  },
  {
    id: 'kreatif-media',
    name: 'PT Kreatif Media Group',
    src: '/images/clients/pt-kreatif-media-group.svg',
    alt: 'Logo PT Kreatif Media Group, klien Langkah Maju Konsultan',
  },
  {
    id: 'mitra-sehat',
    name: 'PT Mitra Sehat Mandiri',
    src: '/images/clients/pt-mitra-sehat-mandiri.svg',
    alt: 'Logo PT Mitra Sehat Mandiri, klien Langkah Maju Konsultan',
  },
  {
    id: 'bangun-karya',
    name: 'PT Bangun Karya Persada',
    src: '/images/clients/pt-bangun-karya-persada.svg',
    alt: 'Logo PT Bangun Karya Persada, klien Langkah Maju Konsultan',
  },
];

// ─── WhatsApp ─────────────────────────────────────────────────────────────────

export const WHATSAPP_MESSAGE =
  'Halo, saya ingin mengetahui lebih lanjut tentang layanan konsultansi HR Langkah Maju Konsultan.';
