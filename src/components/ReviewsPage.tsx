import { useEffect, useState } from 'react';
import { BadgeCheck, Quote, Star } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Portfolio from '@/components/Portfolio';
import { testimonials, type TestimonialItem } from '@/data/content';
import { clientReviews } from '@/data/clientReviews';
import { additionalClientReviews } from '@/data/additionalClientReviews';
import { latestClientReviews } from '@/data/latestClientReviews';
import { importedClientReviews } from '@/data/importedClientReviews';
import { fiverrClientReviews } from '@/data/fiverrClientReviews';
import { verifiedCustomerReviews } from '@/data/verifiedCustomerReviews';
import { secondVerifiedCustomerReviews } from '@/data/verifiedCustomerReviews2';
import prerenderedSupabaseReviews from '@/data/prerenderedSupabaseReviews.json';

type Review = {
  id: string;
  name: string;
  company: string | null;
  rating: number;
  feedback: string;
};

async function getSupabaseClient() {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
  if (!supabaseUrl || !supabaseAnonKey) return null;
  const { createClient } = await import('@supabase/supabase-js');
  return createClient(supabaseUrl, supabaseAnonKey);
}

function getInitials(name: string) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0].toUpperCase()).join('');
}

function formatReviewLocation(location: string | undefined) {
  if (!location?.trim()) return '';
  const normalized = location.replace(/[🇨🇦🇺🇸]/gu, '').trim();
  const parts = normalized.split(',').map((part) => part.trim()).filter(Boolean);
  if (parts.length === 0) return '';

  const stateNames: Record<string, string> = {
    AL: 'Alabama', AK: 'Alaska', AZ: 'Arizona', AR: 'Arkansas', CA: 'California',
    CO: 'Colorado', CT: 'Connecticut', DE: 'Delaware', FL: 'Florida', GA: 'Georgia',
    HI: 'Hawaii', ID: 'Idaho', IL: 'Illinois', IN: 'Indiana', IA: 'Iowa',
    KS: 'Kansas', KY: 'Kentucky', LA: 'Louisiana', ME: 'Maine', MD: 'Maryland',
    MA: 'Massachusetts', MI: 'Michigan', MN: 'Minnesota', MS: 'Mississippi',
    MO: 'Missouri', MT: 'Montana', NE: 'Nebraska', NV: 'Nevada',
    NH: 'New Hampshire', NJ: 'New Jersey', NM: 'New Mexico', NY: 'New York',
    NC: 'North Carolina', ND: 'North Dakota', OH: 'Ohio', OK: 'Oklahoma',
    OR: 'Oregon', PA: 'Pennsylvania', RI: 'Rhode Island', SC: 'South Carolina',
    SD: 'South Dakota', TN: 'Tennessee', TX: 'Texas', UT: 'Utah', VT: 'Vermont',
    VA: 'Virginia', WA: 'Washington', WV: 'West Virginia', WI: 'Wisconsin',
    WY: 'Wyoming', DC: 'District of Columbia',
  };
  const stateNamesLower = new Set(Object.values(stateNames).map((name) => name.toLowerCase()));
  const country = parts[parts.length - 1].toLowerCase();
  const hasUnitedStates = ['united states', 'usa', 'us'].includes(country);
  const hasCanada = country === 'canada';
  const locationParts = (hasUnitedStates || hasCanada) ? parts.slice(0, -1) : parts;
  const region = locationParts[locationParts.length - 1];
  if (!region) return location.trim();
  const expandedRegion = stateNames[region.toUpperCase()] ?? region;
  const isUsState = Boolean(stateNames[region.toUpperCase()]) || stateNamesLower.has(region.toLowerCase());

  if (hasCanada) return `${locationParts.join(', ')}, Canada 🇨🇦`;
  if (isUsState || hasUnitedStates) {
    const cityAndState = locationParts.length > 1
      ? [...locationParts.slice(0, -1), expandedRegion].join(', ')
      : locationParts.join(', ');
    return `${cityAndState}, United States 🇺🇸`;
  }
  return location.trim();
}

export default function ReviewsPage({ pageNumber = 1, pageSize = 150 }: { pageNumber?: number; pageSize?: number }) {
  // Use the build-time approved database snapshot so crawlers and the first hydrated render see the same reviews.
  const [reviews, setReviews] = useState<Review[]>(prerenderedSupabaseReviews as Review[]);

  useEffect(() => {
    // The reviews page already declares its title and description in reviews/index.html.
    // Keep metadata in the initial HTML rather than rewriting it after client-side rendering.
    let active = true;
    getSupabaseClient().then(async (supabase) => {
      if (!active || !supabase) return;
      const { data, error } = await supabase
        .from('reviews')
        .select('id, name, company, rating, feedback')
        .eq('status', 'approved')
        .order('created_at', { ascending: false });
      if (active && !error && data) setReviews(data as Review[]);
    });
    return () => { active = false; };
  }, []);

  const allReviews: TestimonialItem[] = [
    ...testimonials.map((review) => ({ ...review, role: '' })),
    ...additionalClientReviews.map((review) => ({
      id: review.id,
      name: review.name,
      role: '',
      location: review.location,
      avatar: '',
      rating: 5,
      text: review.text,
    })),
    ...latestClientReviews.map((review) => ({
      id: review.id,
      name: review.name,
      role: review.position ?? '',
      location: review.location,
      avatar: '',
      rating: 5,
      text: review.text,
    })),
    ...importedClientReviews.map((review) => ({
      id: review.id,
      name: review.name,
      role: review.position,
      location: review.location,
      avatar: '',
      rating: 5,
      text: review.text,
    })),
    ...clientReviews.map((review) => ({
      id: review.id,
      name: review.name,
      role: '',
      location: review.location,
      avatar: '',
      rating: 5,
      text: review.text,
    })),
    ...verifiedCustomerReviews,
    ...secondVerifiedCustomerReviews,
    ...reviews.map((review) => ({
      id: review.id,
      name: review.name,
      role: '',
      avatar: '',
      rating: review.rating,
      text: review.feedback,
    })),
  ];

  // Add each verified Fiverr review unless its exact text is already present in the website review sources.
  const existingReviewTexts = new Set(allReviews.map((review) => review.text.trim().toLocaleLowerCase()));
  const seenFiverrTexts = new Set<string>();
  const uniqueFiverrReviews = fiverrClientReviews.filter((review) => {
    const key = review.text.trim().toLocaleLowerCase();
    if (existingReviewTexts.has(key) || seenFiverrTexts.has(key)) return false;
    seenFiverrTexts.add(key);
    return true;
  }).map((review) => ({ id: review.id, name: review.name, role: "Fiverr review", location: review.location, avatar: "", rating: review.rating, text: review.text }));
  allReviews.push(...uniqueFiverrReviews);

  // The owner has manually verified these authentic source reviews as five-star reviews.
  // Suppress exact repeated review text while retaining the first source record and its original wording.
  const seenReviewTexts = new Set<string>();
  const allVisibleReviews = allReviews.filter((review) => {
    const key = review.text.trim().replace(/\s+/g, ' ').toLocaleLowerCase();
    if (!key || seenReviewTexts.has(key)) return false;
    seenReviewTexts.add(key);
    return true;
  });

  const totalReviews = allVisibleReviews.length;
  const totalPages = Math.max(1, Math.ceil(totalReviews / pageSize));
  const currentPage = Math.min(totalPages, Math.max(1, Math.floor(pageNumber)));
  const startIndex = (currentPage - 1) * pageSize;
  const visibleReviews = allVisibleReviews.slice(startIndex, startIndex + pageSize);
  const pageUrl = currentPage === 1
    ? 'https://www.fjxstudio.com/reviews/'
    : `https://www.fjxstudio.com/reviews/page/${currentPage}/`;
  const pageHref = (page: number) => page === 1 ? '/reviews/' : `/reviews/page/${page}/`;

  // If the same full reviewer name appears on multiple cards, use the first name
  // consistently for each occurrence to avoid repeating the duplicated full name.
  const reviewerNameCounts = allVisibleReviews.reduce((counts, review) => {
    const key = review.name.trim().toLocaleLowerCase();
    counts.set(key, (counts.get(key) ?? 0) + 1);
    return counts;
  }, new Map<string, number>());
  const getDisplayName = (name: string) => {
    const key = name.trim().toLocaleLowerCase();
    if ((reviewerNameCounts.get(key) ?? 0) < 2) return name;
    return name.trim().split(/\s+/)[0] || name;
  };

  // Publish structured data for the genuine review records already rendered on this page.
  // This describes the testimonials; it does not claim eligibility for self-serving review stars.
  const reviewStructuredData = {
    '@context': 'https://schema.org',
    '@graph': visibleReviews
      .filter((review) => review.text.trim() && review.rating >= 1 && review.rating <= 5)
      .map((review) => ({
        '@type': 'Review',
        '@id': `${pageUrl}#review-${encodeURIComponent(review.id)}`,
        itemReviewed: {
          '@type': 'Organization',
          '@id': 'https://www.fjxstudio.com/#business',
          name: 'FJX Studio',
          url: 'https://www.fjxstudio.com/',
        },
        author: {
          '@type': 'Person',
          name: review.name,
        },
        reviewBody: review.text,
        ...(fiverrClientReviews.find((sourceReview) => sourceReview.id === review.id)?.gigUrl
          ? { url: fiverrClientReviews.find((sourceReview) => sourceReview.id === review.id)?.gigUrl }
          : {}),
        reviewRating: {
          '@type': 'Rating',
          ratingValue: review.rating,
          bestRating: 5,
          worstRating: 1,
        },
      })),
  };
  const reviewStructuredDataJson = JSON.stringify(reviewStructuredData).replace(/</g, '\\u003c');

  return (
    <div className="min-h-screen bg-charcoal-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: reviewStructuredDataJson }} />
      <Navbar />

      <main data-total-reviews={totalReviews} data-current-page={currentPage} className="mx-auto max-w-7xl px-6 pb-20 pt-32 lg:pb-28">
        <header className="mx-auto mb-14 max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-parrot-400/20 px-4 py-2 text-sm font-medium text-parrot-300">
            <Star size={16} className="fill-parrot-400 text-parrot-400" />
            Client Feedback
          </div>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">FJX Studio Reviews &amp; Client Testimonials</h1>
          <p className="mt-5 text-lg leading-relaxed text-charcoal-300">
            Read client feedback about working with FJX Studio on InkSoft store setup, eCommerce store management, product uploads and product catalog support. These testimonials help prospective clients understand the services and project support we provide.
          </p>
          <p className="mt-4 text-sm text-charcoal-400">Showing {startIndex + 1}–{Math.min(startIndex + visibleReviews.length, totalReviews)} of {totalReviews.toLocaleString()} client reviews</p>
        </header>

        <section id="testimonials" aria-label="FJX Studio client reviews">
          <div aria-label="All client reviews" className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleReviews.map((review) => (
              <article key={review.id} data-review-card="true" className="min-w-0 rounded-2xl border border-charcoal-700/60 bg-charcoal-800 p-7 transition-colors hover:border-parrot-400/40">
                <Quote size={30} className="mb-4 text-parrot-400/60" aria-hidden="true" />
                {review.rating > 0 && (
                  <div className="mb-4 flex gap-0.5" role="img" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }).map((_, index) => (
                      <Star key={index} size={16} aria-hidden="true" className="fill-parrot-400 text-parrot-400" />
                    ))}
                  </div>
                )}
                <div className="mb-3 inline-flex items-center gap-1.5 text-xs font-medium text-parrot-300"><BadgeCheck size={14} aria-hidden="true" /> Verified reviews</div>
                <p className="text-sm leading-relaxed text-charcoal-200">“{review.text}”</p>
                <div className="mt-6 flex min-w-0 items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-parrot-400/20 font-display text-sm font-bold text-parrot-300 ring-2 ring-parrot-400/30" aria-hidden="true">
                    {getInitials(review.name)}
                  </div>
                  <div className="min-w-0 break-words">
                    <div className="font-semibold text-white break-words">{getDisplayName(review.name)}</div>
                    {review.role && <div className="text-xs text-charcoal-400 break-words">{review.role}</div>}
                    {review.role === 'Fiverr review' && fiverrClientReviews.find((sourceReview) => sourceReview.id === review.id)?.gigUrl && (
                      <a
                        href={fiverrClientReviews.find((sourceReview) => sourceReview.id === review.id)?.gigUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-block text-xs text-parrot-300 underline underline-offset-2 hover:text-parrot-200"
                      >
                        View original Fiverr source
                      </a>
                    )}
                    {review.location && <div className="mt-0.5 text-xs text-charcoal-500 break-words">{formatReviewLocation(review.location)}</div>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {totalPages > 1 && (
          <nav aria-label="Review pages" className="mx-auto mt-12 flex max-w-3xl items-center justify-between gap-4">
            {currentPage > 1 ? (
              <a href={pageHref(currentPage - 1)} rel="prev" className="inline-flex items-center rounded-xl border border-charcoal-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-parrot-400/60 hover:text-parrot-300">
                Previous reviews
              </a>
            ) : <span />}
            <span className="text-sm text-charcoal-400">Page {currentPage} of {totalPages}</span>
            {currentPage < totalPages ? (
              <a href={pageHref(currentPage + 1)} rel="next" className="inline-flex items-center rounded-xl border border-charcoal-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-parrot-400/60 hover:text-parrot-300">
                Next reviews
              </a>
            ) : <span />}
          </nav>
        )}

        <section className="mx-auto mt-16 max-w-4xl rounded-2xl border border-parrot-400/30 bg-charcoal-800 p-8 text-center sm:p-10" aria-labelledby="fiverr-reviews-heading">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-parrot-400/15 px-4 py-2 text-sm font-medium text-parrot-300">
            <Star size={15} className="fill-parrot-400 text-parrot-400" />
            More Client Feedback
          </div>
          <h2 id="fiverr-reviews-heading" className="font-display text-2xl font-bold text-white sm:text-3xl">See Our Fiverr Reviews</h2>
          <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-charcoal-300">
            Explore additional client feedback and completed-service reviews on the FJX Studio Fiverr profile.
          </p>
          <a
            href="https://www.fiverr.com/fahadharoon387"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-parrot-400 px-6 py-3 font-semibold text-charcoal-900 transition-colors hover:bg-parrot-300"
          >
            See Fiverr Reviews <span aria-hidden="true">↗</span>
          </a>
        </section>

        <section className="mx-auto mt-20 max-w-4xl" aria-labelledby="services-mentioned-heading">
          <h2 id="services-mentioned-heading" className="font-display text-2xl font-bold text-white sm:text-3xl">Services Clients Work With FJX Studio For</h2>
          <p className="mt-4 leading-relaxed text-charcoal-300">
            FJX Studio supports apparel decorators, screen printers, team dealers and other businesses with practical online store tasks. Depending on the project, support can include product setup, catalog updates, product information maintenance and ongoing store administration.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <a href="/inksoft-store-management/" className="rounded-xl border border-charcoal-700 bg-charcoal-800 p-5 text-white transition-colors hover:border-parrot-400/50">
              <h3 className="font-semibold">InkSoft Store Management</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-300">Explore InkSoft store setup, product uploads and ongoing catalog support.</p>
            </a>
            <a href="/ecommerce-store-management/" className="rounded-xl border border-charcoal-700 bg-charcoal-800 p-5 text-white transition-colors hover:border-parrot-400/50">
              <h3 className="font-semibold">eCommerce Store Management</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-300">Learn about online store administration and product management services.</p>
            </a>
          </div>
        </section>

        <div className="mt-16 text-center">
          <a href="/#contact" className="inline-flex items-center gap-2 rounded-xl bg-parrot-400 px-6 py-3 font-semibold text-charcoal-900 transition-colors hover:bg-parrot-300">
            Discuss Your Project
          </a>
          <p className="mt-4 text-sm text-charcoal-400">Have questions about a service? <a href="/services/" className="text-parrot-300 underline underline-offset-4 hover:text-parrot-200">Explore all FJX Studio services</a>.</p>
        </div>
      </main>
      <Portfolio />
      <Footer />
    </div>
  );
}
