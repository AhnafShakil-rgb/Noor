import Link from 'next/link';

export default function NotFound() {
  return <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
    <p className="arabic text-5xl text-gold-600 mb-4" dir="rtl">إِنَّ مَعَ ٱلْعُسْرِ يُسْرًۭا</p>
    <p className="kicker">404 · Page Not Found</p>
    <h1 className="mt-2 text-3xl font-extrabold">This page could not be found</h1>
    <p className="mt-3 text-sm muted">"Indeed, with hardship comes ease." (Qur'an 94:6) The page you requested may have moved. Try searching, or return to the Quran.</p>
    <div className="mt-6 flex flex-wrap justify-center gap-2">
      <Link href="/" className="btn btn-primary">Go Home</Link>
      <Link href="/quran" className="btn">Read Quran</Link>
      <Link href="/search" className="btn">Search</Link>
    </div>
  </div>;
}
