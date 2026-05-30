// ─── Navigation ──────────────────────────────────────────────────────────────

export interface NavLink {
  label: string;
  href: string;
}

// ─── Stats ───────────────────────────────────────────────────────────────────

export interface StatItem {
  value: string;
  label: string;
  icon: string; // Lucide icon name
}

// ─── Services ────────────────────────────────────────────────────────────────

export interface ServiceItem {
  id: string;
  icon: string; // Lucide icon name
  title: string;
  description: string;
}

// ─── Founders ────────────────────────────────────────────────────────────────

export interface FounderProfile {
  id: string;
  name: string;
  credentials: string;
  position: string;
  bio: string;
  imageSrc: string;
  imageAlt: string;
}

// ─── Testimonials ─────────────────────────────────────────────────────────────

export interface Testimonial {
  id: string;
  quote: string;
  authorName: string;
  authorTitle: string;
  authorCompany: string;
  initials: string;
}

// ─── Client Logos ─────────────────────────────────────────────────────────────

export interface ClientLogo {
  id: string;
  name: string;
  src: string;
  alt: string;
}

// ─── Contact Form ─────────────────────────────────────────────────────────────

export interface ContactFormData {
  namaLengkap: string;
  namaPerusahaan: string;
  email: string;
  nomorWhatsApp: string;
  kebutuhanSingkat: string;
}

export interface ContactFormState {
  status: 'idle' | 'loading' | 'success' | 'error';
  message?: string;
}
