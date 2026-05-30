'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Input from '@/components/ui/Input';
import Textarea from '@/components/ui/Textarea';
import { contactFormSchema, type ContactFormSchema } from '@/lib/validations';
import { trackEvent } from '@/lib/gtag';
import type { ContactFormState } from '@/types';

interface ConsultationFormProps {
  variant?: 'light' | 'dark';
}

export default function ConsultationForm({ variant = 'light' }: ConsultationFormProps) {
  const [formState, setFormState] = useState<ContactFormState>({ status: 'idle' });
  const isDark = variant === 'dark';

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormSchema>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormSchema) => {
    setFormState({ status: 'loading' });
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const json = (await response.json().catch(() => ({}))) as { error?: string };
        throw new Error(json.error ?? 'Terjadi kesalahan.');
      }

      trackEvent('form_submit', { form_name: 'consultation' });
      setFormState({
        status: 'success',
        message: 'Terima kasih! Kami akan menghubungi Anda dalam 1×24 jam kerja.',
      });
      reset();
    } catch (err) {
      const raw = err instanceof Error ? err.message : '';
      const isKnownError =
        raw.includes('Terlalu banyak') ||
        raw.includes('Gagal mengirim') ||
        raw.includes('Data tidak valid');
      setFormState({
        status: 'error',
        message: isKnownError
          ? raw
          : 'Terjadi kesalahan. Silakan coba lagi atau hubungi kami via WhatsApp.',
      });
    }
  };

  if (formState.status === 'success') {
    return (
      <div
        role="alert"
        className={`rounded-xl p-6 md:p-7 text-center ${
          isDark
            ? 'bg-navy-700 border border-navy-500'
            : 'bg-white border border-success-500 shadow-card'
        }`}
      >
        <p className={`text-h3 mb-2 ${isDark ? 'text-white' : 'text-navy-900'}`}>
          Permintaan terkirim
        </p>
        <p className={`text-body ${isDark ? 'text-navy-100' : 'text-gray-700'}`}>
          {formState.message}
        </p>
        <button
          type="button"
          onClick={() => setFormState({ status: 'idle' })}
          className={`mt-4 text-small font-medium rounded cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 ${
            isDark
              ? 'text-amber-500 hover:text-amber-400 focus:ring-amber-500 focus:ring-offset-navy-700'
              : 'text-navy-700 hover:text-navy-900 focus:ring-navy-500'
          }`}
        >
          Kirim permintaan lain
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label="Form permintaan konsultasi"
      className={`rounded-xl p-6 md:p-8 flex flex-col gap-5 ${
        isDark
          ? 'bg-navy-700 border border-navy-500 shadow-card-lg'
          : 'bg-white border border-gray-200 shadow-card'
      }`}
    >
      <Input
        label="Nama Lengkap"
        type="text"
        placeholder="Budi Santoso"
        autoComplete="name"
        required
        error={errors.namaLengkap?.message}
        dark={isDark}
        {...register('namaLengkap')}
      />

      <Input
        label="Nama Perusahaan"
        type="text"
        placeholder="PT Maju Bersama"
        autoComplete="organization"
        required
        error={errors.namaPerusahaan?.message}
        dark={isDark}
        {...register('namaPerusahaan')}
      />

      <Input
        label="Email"
        type="email"
        placeholder="budi@perusahaan.com"
        autoComplete="email"
        required
        error={errors.email?.message}
        dark={isDark}
        {...register('email')}
      />

      <Input
        label="Nomor WhatsApp"
        type="tel"
        placeholder="08123456789"
        autoComplete="tel"
        required
        hint="Format: 08xx atau +628xx"
        error={errors.nomorWhatsApp?.message}
        dark={isDark}
        {...register('nomorWhatsApp')}
      />

      <Textarea
        label="Kebutuhan Singkat"
        placeholder="Ceritakan kebutuhan HR perusahaan Anda secara singkat..."
        required
        rows={4}
        error={errors.kebutuhanSingkat?.message}
        dark={isDark}
        {...register('kebutuhanSingkat')}
      />

      {formState.status === 'error' && (
        <p role="alert" className="text-small text-error-500">
          {formState.message}
        </p>
      )}

      <button
        type="submit"
        disabled={formState.status === 'loading'}
        className={`w-full inline-flex items-center justify-center px-6 py-3 font-semibold text-body rounded-xl transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 ${
          isDark
            ? 'bg-amber-500 text-navy-900 hover:bg-amber-400 focus:ring-amber-500 focus:ring-offset-navy-700 shadow-card hover:shadow-card-hover'
            : 'bg-navy-700 text-white hover:bg-navy-900 focus:ring-navy-500 shadow-card hover:shadow-card-hover'
        }`}
      >
        {formState.status === 'loading' ? 'Mengirim...' : 'Kirim Permintaan Konsultasi'}
      </button>
    </form>
  );
}
