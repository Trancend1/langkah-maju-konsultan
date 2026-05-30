import { z } from 'zod';

export const contactFormSchema = z.object({
  namaLengkap: z
    .string()
    .min(2, 'Nama lengkap minimal 2 karakter')
    .max(100, 'Nama lengkap maksimal 100 karakter'),

  namaPerusahaan: z
    .string()
    .min(2, 'Nama perusahaan minimal 2 karakter')
    .max(150, 'Nama perusahaan maksimal 150 karakter'),

  email: z.string().email('Format email tidak valid'),

  nomorWhatsApp: z
    .string()
    .min(9, 'Nomor WhatsApp minimal 9 digit')
    .max(15, 'Nomor WhatsApp maksimal 15 digit')
    .regex(/^[0-9+\-\s()]+$/, 'Format nomor WhatsApp tidak valid'),

  kebutuhanSingkat: z
    .string()
    .min(10, 'Ceritakan kebutuhan Anda minimal 10 karakter')
    .max(1000, 'Deskripsi maksimal 1000 karakter'),
});

export type ContactFormSchema = z.infer<typeof contactFormSchema>;
