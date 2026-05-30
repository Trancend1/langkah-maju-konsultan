import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <p className="text-tiny text-navy-500 uppercase tracking-widest mb-4">404</p>
        <h1 className="text-h1 text-navy-900 mb-4">Halaman tidak ditemukan</h1>
        <p className="text-body text-gray-500 mb-8">
          Halaman yang Anda cari tidak ada atau telah dipindahkan.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center px-6 py-3 bg-navy-700 text-white font-medium text-base rounded-md hover:bg-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-500 focus:ring-offset-2 transition-colors duration-150 cursor-pointer"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </main>
  );
}
