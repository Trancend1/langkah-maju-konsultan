# langkah-maju-konsultan

Website company profile one-page untuk Langkah Maju Konsultan — firma konsultansi HR & SDM Surabaya — yang mengubah pengunjung menjadi prospek via WhatsApp atau form konsultasi. Bukan blog, bukan booking platform, bukan multi-bahasa.

---

## 1. Documentation Map

| Topik                                        | Source of Truth                   |
| -------------------------------------------- | --------------------------------- |
| Identitas & filosofi project                 | `.docs/langkah-maju-konsultan.md` |
| Brief klien & struktur halaman               | `.docs/client-brief.md`           |
| Rencana eksekusi teknis & fase               | `.docs/execution-blueprint.md`    |
| Visual language (warna, tipografi, komponen) | `.docs/design-system.md`          |
| Daftar & spek aset, copywriting final        | `.docs/assets-guide.md`           |

CLAUDE.md cite, tidak menduplikasi konten dari file-file di atas.

---

## 2. Progress

### 2.1 Roadmap

```
Phase 1 — Foundation Setup    [Hari 1]
Phase 2 — Core Components     [Hari 2]
Phase 3 — Section Build       [Hari 3–4]
Phase 4 — Form & Integrations [Hari 5]
Phase 5 — Polish, QA & Deploy [Hari 6–7]
```

### 2.2 Reusable Phase Gate

Checklist wajib sebelum exit setiap fase:

- [ ] Scope fase selesai sesuai acceptance criteria di `execution-blueprint.md`
- [ ] Tidak ada TypeScript error (`npm run build` bersih)
- [ ] Tidak ada console error/warning di browser
- [ ] Mobile 375px dan desktop 1280px tampil baik
- [ ] Demo to self: lihat end-to-end sekali sebelum lanjut
- [ ] Catat lesson learned di Phase Log

### 2.3 Active Phase

**Phase 5 — Polish, QA & Deploy**

Sprint fokus: Audit copywriting, optimasi gambar, smooth scroll, loading state form, OG image, Lighthouse audit, domain setup, deploy ke Vercel.

Next: Project selesai setelah klien approval

### 2.4 Exit Criteria (Phase 5)

#### Polish
- [x] Audit semua copywriting (typo, konsistensi tone) — clean, tone konsisten
- [ ] Optimasi semua gambar (WebP, ukuran tepat, lazy loading) — pending aset foto asli
- [x] Loading state form submit sudah ada ✅ (sudah ada — "Mengirim...")
- [x] Success/error toast atau message untuk form ✅ (sudah ada)
- [x] Semua link external `rel="noopener noreferrer"` ✅
- [x] Favicon tampil di tab browser ✅ (placeholder — finalisasi saat logo final)
- [x] OG image ✅ — `src/app/opengraph-image.tsx` via Next.js ImageResponse (1200×630, branded navy/amber)
- [x] AboutSection DOM order fix — placeholder initials sebelum `<Image>` (sama seperti HeroSection)

#### QA
- [ ] Test di Chrome, Safari, Firefox
- [ ] Test di 2 device fisik (Android + iPhone / DevTools)
- [ ] Lighthouse Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95
- [x] Meta tags lengkap: title, description, OG, Twitter Card ✅
- [x] sitemap.xml ✅ — `src/app/sitemap.ts` (Next.js dynamic, satu URL homepage)
- [x] robots.txt ✅ (sudah ada di `public/robots.txt`)
- [x] 404 page tampil benar ✅

#### Deploy
- [ ] Push final code ke main branch
- [ ] Deploy ke Vercel production
- [ ] Setup custom domain + DNS
- [ ] SSL aktif (https)
- [ ] Submit sitemap ke Google Search Console

#### Env vars yang perlu diisi di Vercel (dan `.env.local` untuk dev)
- `RESEND_API_KEY` — dari dashboard resend.com
- `CONTACT_EMAIL_TO` — email penerima form konsultasi
- `CONTACT_EMAIL_FROM` — sender (harus domain terverifikasi di Resend)
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — nomor WA bisnis klien (format: `628xxxx`)
- `NEXT_PUBLIC_GA_ID` — dari Google Analytics 4 property
- `NEXT_PUBLIC_SITE_URL` — URL production (`https://langkahmajukonsultan.id`)

### 2.5 Phase Log

| Phase                      | Status | Lesson                                                                                                                              | Carry Forward                                                                                      |
| -------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Phase 1 — Foundation Setup | ✅     | create-next-app tidak bisa init ke non-empty dir — scaffold manual lebih cepat                                                      | Semua config + struktur folder + placeholder sections dibuat sekaligus                             |
| Phase 2 — Core Components  | ✅     | Dibuat bersamaan Phase 1 — Button, Input, Textarea, Card, Container, Header, Footer                                                 | Visual check masih perlu dilakukan                                                                 |
| Phase 3 — Section Build    | ✅     | DOM order bug: overlay setelah `<Image>` → image tak pernah terlihat. `<Button><a>` invalid HTML. favicon.ico belum ada.            | Swap placeholder div sebelum Image; inline `<a>` untuk nav CTA; tambah favicon.ico placeholder.   |
| Phase 4 — Form & Integrations | ✅  | Resend harus lazy-init (bukan module-level) atau build gagal saat `RESEND_API_KEY` undefined. `npm run build` setelah dev server start → stale `.next` cache, perlu restart. | Selalu isi `.env.local` sebelum test form end-to-end. Delete `.next` dan restart dev server setelah `npm install`. |

---

## 3. Stack (Locked)

| Layer     | Tool                         | Catatan                               |
| --------- | ---------------------------- | ------------------------------------- |
| Framework | Next.js 14 (App Router)      | —                                     |
| Language  | TypeScript (strict mode)     | —                                     |
| Styling   | Tailwind CSS 3.4             | Custom theme di `tailwind.config.ts`  |
| Icons     | Lucide React                 | Satu-satunya icon library, jangan mix |
| Form      | React Hook Form + Zod        | —                                     |
| Email     | Resend                       | Free tier 100 email/hari              |
| Analytics | GA4 + Vercel Analytics       | —                                     |
| Hosting   | Vercel (free tier)           | —                                     |
| Font      | Inter via `next/font/google` | Weight: 400, 500, 600, 700            |
| Testing   | Manual QA saja               | Scope terlalu kecil untuk test suite  |

Perubahan stack wajib lewat ADR eksplisit — tidak boleh langsung diubah saat coding.

---

## 4. AI Instructions

### 4.1 Before Coding

1. Baca section yang relevan dari `.docs/` sebelum menyentuh file apapun.
2. Cek copywriting final di `.docs/assets-guide.md` section 7 — semua teks sudah disepakati klien, jangan karang sendiri.
3. Cek status aset di `.docs/assets-guide.md` — jika aset belum ada, pakai placeholder eksplisit dan catat `// TODO: replace with real asset`.
4. Verifikasi `tailwind.config.ts` punya custom colors sebelum pakai class `navy-*` atau `amber-*`.

### 4.2 Code Rules (Non-Negotiable)

- **TypeScript strict** — tidak boleh ada `any` tanpa justifikasi.
- **Mobile-first** — semua class Tailwind dimulai dari mobile, override ke `md:` dan `lg:`.
- **`next/image`** untuk semua gambar — tidak boleh `<img>` biasa. Hero image pakai `priority`.
- **`next/font`** untuk Inter — tidak boleh CDN font.
- **Container standar:** `max-w-7xl mx-auto px-4 md:px-6 lg:px-8`
- **Section padding standar:** `py-16 md:py-20 lg:py-24`
- **Heading hierarchy linear** — h1 → h2 → h3, tidak boleh skip level.
- **Focus state** — setiap interactive element wajib ada `focus:ring-2 focus:ring-navy-500 focus:ring-offset-2`.
- **External links** — wajib `target="_blank" rel="noopener noreferrer"`.
- **Form validation** — selalu pakai Zod schema, tidak boleh validasi ad-hoc.
- Warna dari token design system saja (`navy-*`, `gray-*`, `amber-*`). Tidak boleh hex literal di className.

### 4.3 Anti-Slop

- ❌ Jangan pakai gradient mencolok — klien minta "jangan startup-ish".
- ❌ Jangan animasi yang tidak bertujuan — parallax, sliding text per huruf, auto-playing carousel, cursor follower semuanya dilarang.
- ❌ Jangan tambah section atau fitur yang tidak ada di brief — scope sudah locked.
- ❌ Jangan pakai stock photo untuk foto tim/founder — harus foto asli klien (atau placeholder eksplisit sementara).
- ❌ Jangan import library besar yang tidak perlu (lodash full, dll).
- ❌ Jangan `<img>` biasa — pakai `next/image`.
- ❌ Jangan lorem ipsum di commit final — konten final sudah ada di `.docs/assets-guide.md`.

### 4.4 Scope Discipline

Project ini **bukan**:

- Platform booking online
- Portal pendaftaran workshop
- Blog content marketing
- Multi-bahasa

Jika ada permintaan di luar scope ini, catat di Change Log `.docs/client-brief.md` dan konfirmasi ke klien sebelum eksekusi.

### 4.5 Communication

- Filter keputusan desain/copywriting: _"Apakah ini bikin Langkah Maju kelihatan lebih bisa dipercaya?"_
- Tone konten: profesional tapi hangat. Hindari jargon HR teknis di section public-facing.
- Saat ragu soal visual, cek Quick Reference Card di `.docs/design-system.md` section 12.
- Saat ragu soal aset, cek `.docs/assets-guide.md`.

### 4.6 Contribution Identity

- ❌ Jangan tambah `Co-Authored-By: Claude` atau model AI lain di commit message.
- ❌ Jangan tambah tag `🤖 Generated with Claude Code` di commit/PR body.
- ✅ Author + committer = owner repo (manusia).
- ✅ AI = ghostwriter. Akuntabilitas tetap di owner.
