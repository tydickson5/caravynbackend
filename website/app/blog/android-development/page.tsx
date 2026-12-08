import type { Metadata } from 'next';
import {
  BlogNav,
  BlogFooter,
  BlogContainer,
  BlogHeader,
  BlogHeading,
  BlogParagraph,
  BlogImage, // Uncomment when replacing a screenshot placeholder below
  BlogCallout,
  BlogWaitlistCTA,
} from '../components';
import { buildBlogPostingJsonLd, buildPageMetadata } from '../../lib/seo';

const postTitle = 'Building Caravyn for Android: Early Progress & What Comes Next - Caravyn Blog';
const postDescription =
  'A quick look at the Caravyn idea, our early Android build, screenshots from development, and what is planned for the upcoming Android public beta.';

export const metadata: Metadata = buildPageMetadata({
  title: postTitle,
  description: postDescription,
  path: '/blog/android-development',
  type: 'article',
  publishedTime: '2026-12-08T00:00:00Z',
  image: '/blog/android-development-cover.svg',
  keywords: [
    'Caravyn Android',
    'Caravyn Android beta',
    'travel app Android development',
    'trip mapping app Android',
  ],
});

const jsonLd = buildBlogPostingJsonLd({
  headline: 'Building Caravyn for Android: Early Progress & What Comes Next',
  description: postDescription,
  slug: 'android-development',
  datePublished: '2026-12-08',
  image: '/blog/android-development-cover.svg',
});

export default function AndroidDevelopmentBlogPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F9F1E5] dark:bg-[#090606] text-gray-900 dark:text-white transition-colors">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogNav />

      <main className="flex-1">
        <BlogContainer maxWidth="standard">
          {/* Article Header */}
          <BlogHeader
            title="Building Caravyn for Android: Early Progress & What Comes Next"
            subtitle="Updates on the progress of bringing Caravyn to Android users. This is the start from a class project and will be expanded to the full functionality within the coming weeks."
            category="Engineering & Updates"
            date="December 8, 2026"
            readTime="4 min read"
            author={{
              name: 'Caravyn Team',
              role: 'Mobile Development',
            }}
            coverImage={{
              src: '/blog/android-development-cover.svg',
              alt: 'Caravyn Android early development preview',
              caption: 'Bringing Caravyn travel mapping and stories to Android.',
            }}
          />

          {/* Synopsis of the Idea */}
          <BlogParagraph lead>
            Caravyn is a travel app which allows users to post their travel experiences and thoughts with friends or the whole world. Take pictures or videos and upload them to your trips.
          </BlogParagraph>

          <BlogParagraph>
            With Caravyn, travelers map out their journeys stop by stop—pairing photos, videos, and honest field notes directly with geographic pins. Instead of chasing algorithms, you get a clean visual chronicle of where you went and a helpful route that friends and fellow travelers can actually follow.
          </BlogParagraph>

          {/* Android Status */}
          <BlogHeading level="h2">
            Where Android Stands Right Now
          </BlogHeading>

          <BlogParagraph>
            While our iOS experience has been leading the first wave of testing, Android development is officially underway. Right now, the Android version is intentionally simple—focused on getting the core foundation, navigation, map rendering, and trip creation flow working cleanly without bloat.
          </BlogParagraph>

          <BlogCallout type="insight" title="Android Public Beta & Release Roadmap">
            The Android app is still an early, stripped-down build today, so it is not open for wide testing just yet. Once the core screens and map interactions are polished, we will open an <strong>Android public beta test</strong> ahead of our full Google Play release.
          </BlogCallout>

          {/* =================================================================
              SCREENSHOTS SECTION (Drop your Android screenshots here!)
             ================================================================= */}
          <BlogHeading level="h2">
            Early Android Screenshots & Notes
          </BlogHeading>

          <BlogParagraph>
            Here is a quick look at what the Android app looks like in its current early stage, along with a few notes on what each screen is doing.
          </BlogParagraph>

          {/* SCREENSHOT + TEXT BOX #1 */}
          <BlogHeading level="h3">
            1. [Screenshot Title #1 — Map]
          </BlogHeading>

          <BlogImage
            src="/blog/map.png"
            alt="Android app screenshot 1"
            caption="Main map page"
            aspectRatio="auto"
            className="max-w-xs sm:max-w-sm mx-auto"
          />

          {/* EDITABLE TEXT BOX #1 */}
          <div className="my-6 p-5 sm:p-6 rounded-2xl border border-gray-200/80 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/60 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-[#4B2492] dark:text-purple-400 mb-2">
              Notes — Screen 1
            </p>
            <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
              Unforutunatly we have to use Mapbox for now (might switch to a free open street view later)
            </p>
          </div>

          {/* SCREENSHOT + TEXT BOX #2 */}
          <BlogHeading level="h3">
            2. [Screenshot Title #2 — Account page]
          </BlogHeading>

          <BlogImage
            src="/blog/account.png"
            alt="Android app account screenshot"
            caption="Account page"
            aspectRatio="auto"
            className="max-w-xs sm:max-w-sm mx-auto"
          />

          {/* EDITABLE TEXT BOX #2 */}
          <div className="my-6 p-5 sm:p-6 rounded-2xl border border-gray-200/80 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/60 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-[#4B2492] dark:text-purple-400 mb-2">
              Notes — Screen 2
            </p>
            <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
              Will get trip functionality soon like in iOS version
            </p>
          </div>

          {/* SIDE-BY-SIDE SCREENSHOT GRID (Optional 2-up phone screenshots) */}
          <BlogHeading level="h3">
            3. Side-by-Side Progress Shots (Optional)
          </BlogHeading>

          <div className="my-6 grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
            <BlogImage
              src="/blog/post.png"
              alt="Android post page screenshot"
              caption="Android post page"
              aspectRatio="auto"
              className="my-0 w-full max-w-xs mx-auto"
            />

            <BlogImage
              src="/blog/post-comparison.png"
              alt="iOS post page screenshot"
              caption="iOS post page"
              aspectRatio="auto"
              className="my-0 w-full max-w-xs mx-auto"
            />
          </div>

          {/* What's Next / Waitlist CTA */}
          <BlogHeading level="h2">
            Coming Soon: Android Public Beta
          </BlogHeading>

          <BlogParagraph>
            Our goal is to make sure Android feels just as responsive and enjoyable to map trips with as iOS before opening the doors broadly. Stay tuned for more dev updates as we get closer to the public beta test and full release.
          </BlogParagraph>

          <BlogWaitlistCTA
            title="Want early access when the Android beta drops?"
            description="Join the Caravyn waitlist and let us know what trips you have coming up. We will reach out as soon as the Android public beta opens."
          />
        </BlogContainer>
      </main>

      <BlogFooter />
    </div>
  );
}
