import type { Metadata } from 'next';
import Link from 'next/link';
import { WaitlistForm } from '../waitlist_form/form';
import { buildPageMetadata } from '../lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Caravyn - Spring Trips Application',
  description:
    'Share your upcoming Spring trips on Caravyn. Apply to post travel photos, interactive routes, and insights from the places you visit.',
  path: '/waitlist',
  keywords: [
    'Caravyn Spring trips',
    'Caravyn waitlist',
    'travel app beta',
    'Spring travel creators',
    'interactive travel journal',
  ],
});

export default function WaitlistPage() {
  return (
    <main className="min-h-screen w-full bg-[#F9F1E5] dark:bg-[#090606] py-12 sm:py-20 px-4 flex flex-col items-center justify-center relative transition-colors">
      {/* Top Navigation Pill */}
      <nav className="absolute top-6 flex items-center gap-3 px-4 py-2 rounded-full bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border border-gray-200/80 dark:border-zinc-800/80 shadow-sm text-xs font-semibold">
        <Link
          href="/"
          className="text-[#4B2492] dark:text-purple-400 font-extrabold tracking-tight hover:opacity-80 transition-opacity"
        >
          Caravyn
        </Link>
        <span className="text-gray-300 dark:text-zinc-700">•</span>
        <Link
          href="/contest"
          className="text-gray-600 dark:text-gray-300 hover:text-[#4B2492] dark:hover:text-purple-300 transition-colors"
        >
          Contest
        </Link>
      </nav>

      <div className="text-center max-w-xl mb-8 sm:mb-10 mt-12 sm:mt-0">
        <span
          style={{ color: '#4B2492', backgroundColor: 'rgba(75, 36, 146, 0.1)' }}
          className="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider inline-block mb-4 dark:bg-[#4B2492]/25 dark:text-purple-300"
        >
          🌸 Spring Trips Cohort • Creator Access
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4">
          Share travel ideas with experiences of your own
        </h1>
        <p className="text-base text-gray-600 dark:text-gray-300">
          I am looking for anyone who is an avid traveller planning Spring trips and willing to provide thoughtful insights and media for the places you visit.
        </p>
      </div>

      <WaitlistForm />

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
