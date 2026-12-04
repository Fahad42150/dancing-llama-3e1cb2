import { useEffect, useState } from 'react';
import { ArrowLeft, Quote, Star } from 'lucide-react';
import { testimonials, type TestimonialItem } from '@/data/content';
import { clientReviews } from '@/data/clientReviews';
import { additionalClientReviews } from '@/data/additionalClientReviews';
import { latestClientReviews } from '@/data/latestClientReviews';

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

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    document.title = 'Client Reviews | FJX Studio';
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
      rating: 0,
      text: review.text,
    })),
    ...latestClientReviews.map((review) => ({
      id: review.id,
      name: review.name,
      role: review.position ?? '',
      location: review.location,
      avatar: '',
      rating: 0,
      text: review.text,
    })),
    ...clientReviews.map((review) => ({
      id: review.id,
      name: review.name,
      role: '',
      location: review.location,
      avatar: '',
      rating: 0,
      text: review.text,
    })),
    ...reviews.map((review) => ({
      id: review.id,
      name: review.name,
      role: '',
      avatar: '',
      rating: review.rating,
      text: review.feedback,
    })),
  ];


  // Remove repeated review copy while preserving the first occurrence and its card metadata.
  const normalizedReviewText = (text: string) =>
    text.normalize('NFKC').toLocaleLowerCase().replace(/[\s\p{P}\p{S}]+/gu, ' ').trim();
  const seenReviewText = new Set<string>();
  const uniqueReviews = allReviews.filter((review) => {
    const normalized = normalizedReviewText(review.text);
    if (!normalized || seenReviewText.has(normalized)) return false;
    seenReviewText.add(normalized);
    return true;
  }).map((review) => ({
    ...review,
    // Older imported reviews have no rating; show the site's standard five-star rating.
    // Preserve any rating that is already present.
    rating: review.rating > 0 ? review.rating : 5,
  }));

  return (
    <div className="min-h-screen bg-charcoal-900">
      <header className="border-b border-charcoal-700/70 bg-charcoal-900/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="/" className="flex items-center gap-2 text-xl font-display font-extrabold tracking-tight text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-parrot-400 text-sm text-charcoal-900">FJ</span>
            FJX <span className="text-parrot-400">Studio</span>
          </a>
          <a href="/" className="inline-flex items-center gap-2 rounded-xl border border-charcoal-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-parrot-400 hover:text-parrot-300">
            <ArrowLeft size={16} /> Back to Home
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-parrot-400/20 px-4 py-2 text-sm font-medium text-parrot-300">
            <Star size={16} className="fill-parrot-400 text-parrot-400" />
            Client Feedback
          </div>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">What Our Clients Say</h1>
          <p className="mt-5 text-lg leading-relaxed text-charcoal-300">
            Read feedback from businesses that have worked with FJX Studio for eCommerce support, InkSoft store setup and product catalog management.
          </p>
          <p className="mt-4 text-sm text-charcoal-400">{uniqueReviews.length} client {uniqueReviews.length === 1 ? 'review' : 'reviews'}</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {uniqueReviews.map((review) => (
            <article key={review.id} className="rounded-2xl border border-charcoal-700/60 bg-charcoal-800 p-7 transition-colors hover:border-parrot-400/40">
              <Quote size={30} className="mb-4 text-parrot-400/60" />
              {review.rating > 0 && (
                <div className="mb-4 flex gap-0.5" role="img" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: review.rating }).map((_, index) => (
                    <Star key={index} size={16} aria-hidden="true" className="fill-parrot-400 text-parrot-400" />
                  ))}
                </div>
              )}
              <p className="text-sm leading-relaxed text-charcoal-200">“{review.text}”</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-parrot-400/20 font-display text-sm font-bold text-parrot-300 ring-2 ring-parrot-400/30" aria-hidden="true">
                  {getInitials(review.name)}
                </div>
                <div>
                  <div className="font-semibold text-white">{review.name}</div>
                  {review.role && <div className="text-xs text-charcoal-400">{review.role}</div>}
                  {review.location && <div className="mt-0.5 text-xs text-charcoal-500">{review.location}</div>}
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-16 text-center">
          <a href="/#testimonials" className="inline-flex items-center gap-2 rounded-xl bg-parrot-400 px-6 py-3 font-semibold text-charcoal-900 transition-colors hover:bg-parrot-300">
            <ArrowLeft size={17} /> Return to Homepage
          </a>
        </div>
      </main>
      <footer className="border-t border-charcoal-700/70 py-7 text-center text-sm text-charcoal-400">
        © {new Date().getFullYear()} FJX Studio. All rights reserved.
      </footer>
    </div>
  );
}
