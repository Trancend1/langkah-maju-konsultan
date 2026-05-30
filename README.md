# Langkah Maju Konsultan

Website company profile one-page untuk Langkah Maju Konsultan — firma konsultansi HR & SDM Surabaya.

## Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS 3.4 dengan custom design system
- **Icons:** Lucide React
- **Form:** React Hook Form + Zod
- **Email:** Resend (Phase 4)
- **Hosting:** Vercel

## Development

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## Project Docs

Semua dokumentasi ada di `.docs/`:

| File                     | Isi                                    |
| ------------------------ | -------------------------------------- |
| `client-brief.md`        | Brief klien, struktur halaman, goals   |
| `design-system.md`       | Warna, tipografi, komponen             |
| `execution-blueprint.md` | Fase kerja, struktur folder, checklist |
| `assets-guide.md`        | Daftar aset, copywriting final         |

## Environment Variables

Copy `.env.example` ke `.env.local` dan isi dengan nilai asli:

```bash
cp .env.example .env.local
```

## Build

```bash
npm run build
npm run start
```
