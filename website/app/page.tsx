import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ANDROID_BETA_EMAIL,
  APP_STORE_URL,
  buildPageMetadata,
} from './lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Caravyn - Download on iOS (500 Spots)',
  description:
    'Download Caravyn on the App Store for iOS—limited to 500 spots. Map your trips, share travel photos and field notes, or email tydickson255@gmail.com to beta test on Android.',
  path: '/',
  keywords: [
    'Caravyn',
    'Caravyn iOS app',
    'Caravyn App Store',
    'travel app',
    'interactive travel journal',
    'trip mapping app',
    'Android travel app beta',
  ],
});

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-[#F9F1E5] dark:bg-[#090606] py-12 sm:py-20 px-4 flex flex-col items-center justify-center relative transition-colors">
      {/* Top Navigation Pill */}
      <nav className="absolute top-6 flex items-center gap-3 px-4 py-2 rounded-full bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border border-gray-200/80 dark:border-zinc-800/80 shadow-sm text-xs font-semibold">
        <span className="text-[#4B2492] dark:text-purple-400 font-extrabold tracking-tight">
          Caravyn
        </span>
        <span className="text-gray-300 dark:text-zinc-700">•</span>
        <Link
          href="/contest"
          className="text-gray-600 dark:text-gray-300 hover:text-[#4B2492] dark:hover:text-purple-300 transition-colors"
        >
          Contest
        </Link>
      </nav>

      {/* Hero + App Store Download */}
      <div className="text-center max-w-xl mt-12 sm:mt-0">
        <span
          style={{ color: '#4B2492', backgroundColor: 'rgba(75, 36, 146, 0.1)' }}
          className="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider inline-block mb-4 dark:bg-[#4B2492]/25 dark:text-purple-300"
        >
          Downloadable on iOS • Only 500 Spots
        </span>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4">
          Share travel ideas with experiences of your own
        </h1>

        <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
          Turn your travels into interactive mapped journeys. Pin photos, videos, and honest field notes for the places you visit.
        </p>

        {/* Primary App Store CTA Card */}
        <div className="w-full max-w-lg mx-auto p-7 sm:p-8 bg-white dark:bg-[#18181b] rounded-2xl shadow-xl border border-gray-100 dark:border-zinc-800 transition-all">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-800 dark:text-amber-300 border border-amber-500/25 mb-3">
            <span>Limited iOS Release — Only 500 Spots Available</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Download on the App Store
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-6">
            Caravyn is now downloadable on iOS, capped at 500 spots for this release. Grab a spot to map your routes and share trips from the road.
          </p>

          <div className="flex justify-center">
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-xl bg-black dark:bg-white text-white dark:text-black font-semibold shadow-md hover:opacity-90 active:scale-[0.99] transition"
            >
              <svg
                className="w-6 h-6 flex-shrink-0"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.68-.82 1.14-1.97 1.01-3.11-.98.04-2.17.65-2.87 1.47-.62.72-1.17 1.88-1.02 3 .11.01 2.19-.54 2.88-1.36" />
              </svg>
              <span className="text-left leading-tight">
                <span className="block text-[10px] font-medium opacity-80">
                  Download on the
                </span>
                <span className="block text-base font-bold">
                  App Store
                </span>
              </span>
            </a>
          </div>
        </div>

        {/* Android Beta Testing Section */}
        <section className="w-full max-w-lg mx-auto mt-5 p-6 bg-white/80 dark:bg-[#18181b]/90 rounded-2xl shadow-md border border-gray-200/80 dark:border-zinc-800 text-left transition-all">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#4B2492]/10 text-[#4B2492] dark:bg-[#4B2492]/25 dark:text-purple-300 mb-2.5">
            <span>Android Beta</span>
          </div>
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-1.5">
            Want to beta test on Android?
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-3">
            Our Android version is in active development. If you want to beta test Caravyn on Android, reach out directly at{' '}
            <a
              href={`mailto:${ANDROID_BETA_EMAIL}?subject=${encodeURIComponent('Caravyn Android Beta Test')}`}
              className="font-semibold text-[#4B2492] dark:text-purple-400 underline underline-offset-2 hover:opacity-80"
            >
              {ANDROID_BETA_EMAIL}
            </a>
            .
          </p>
          <a
            href={`mailto:${ANDROID_BETA_EMAIL}?subject=${encodeURIComponent('Caravyn Android Beta Test')}`}
            style={{ backgroundColor: '#4B2492' }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white shadow-sm hover:opacity-95 active:scale-[0.99] transition"
          >
            <span>Email {ANDROID_BETA_EMAIL}</span>
            <span>&rarr;</span>
          </a>
        </section>
      </div>

      <footer className="mt-12 text-center text-xs text-gray-400 dark:text-zinc-600 flex items-center justify-center gap-3">
        <span>&copy; {new Date().getFullYear()} Caravyn</span>
        <span>•</span>
        <Link
          href="/privacy"
          className="hover:text-[#4B2492] dark:hover:text-purple-400 transition-colors underline-offset-2 hover:underline"
        >
          Privacy Policy
        </Link>
        <span>•</span>
        <Link
          href="/terms"
          className="hover:text-[#4B2492] dark:hover:text-purple-400 transition-colors underline-offset-2 hover:underline"
        >
          Terms of Service
        </Link>
      </footer>
    </main>
  );
}
