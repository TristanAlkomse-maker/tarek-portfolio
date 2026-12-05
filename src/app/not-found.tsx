import Link from 'next/link';
import './globals.css';

// Fallback for requests that never reach a locale segment.
export default function GlobalNotFound() {
  return (
    <html lang="en" dir="ltr" data-theme="dark">
      <body className="flex min-h-screen items-center justify-center bg-[#101010] text-[#F4F1EA]">
        <div className="text-center">
          <p className="eyebrow text-[#C6AE82]">404</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight">Page not found</h1>
          <Link href="/en" className="mt-8 inline-block border-b border-[#C6AE82] pb-1 text-sm">
            Back to home
          </Link>
        </div>
      </body>
    </html>
  );
}
