import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Star, Quote, Send, CheckCircle2, MessageSquarePlus, X, ChevronLeft, ChevronRight, BadgeCheck } from 'lucide-react';
import { testimonials, type TestimonialItem } from '@/data/content';
import { useReveal } from '@/hooks/useReveal';

async function getSupabaseClient() {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
  if (!supabaseUrl || !supabaseAnonKey) return null;

  // Keep the Supabase SDK out of the initial homepage bundle.
  const { createClient } = await import('@supabase/supabase-js');
  return createClient(supabaseUrl, supabaseAnonKey);
}

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

export default function Testimonials() {
  const { ref, isVisible } = useReveal();
  const carouselRef = useRef<HTMLDivElement>(null);
  const loadMoreRef = useRef<HTMLDivElement>(null);
  const [completeTestimonials, setCompleteTestimonials] = useState<TestimonialItem[]>([]);
  const [visibleReviewCount, setVisibleReviewCount] = useState(6);
  const moveCarousel = (direction: -1 | 1) => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    const card = carousel.querySelector<HTMLElement>('[data-review-card]');
    carousel.scrollBy({ left: direction * ((card?.getBoundingClientRect().width ?? carousel.clientWidth) + 24), behavior: 'smooth' });
  };
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [rating, setRating] = useState(5);
  const [feedback, setFeedback] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');



  // Start with six server-rendered cards. Load the full review library only
  // when this section approaches the viewport, then append cards in small
  // batches as visitors move through the horizontal carousel.
  const homepageTestimonials: TestimonialItem[] = testimonials.slice(0, 6).map((review) => ({ ...review, role: review.id.startsWith('client-') ? '' : review.role }));

  useEffect(() => {
    if (!isVisible || completeTestimonials.length > 0) return;
    let cancelled = false;

    Promise.all([
      import('@/data/content'),
      import('@/data/additionalClientReviews'),
      import('@/data/latestClientReviews'),
      import('@/data/importedClientReviews'),
      import('@/data/clientReviews'),
      import('@/data/fiverrClientReviews'),
      import('@/data/prerenderedSupabaseReviews.json'),
      import('@/data/verifiedCustomerReviews'),
      import('@/data/verifiedCustomerReviews2'),
     ]).then(([content, additional, latest, imported, clients, fiverr, supabaseSnapshot, verified, verified2]) => {
      const combined: TestimonialItem[] = [
        ...content.testimonials.map((review) => ({ ...review, role: review.id.startsWith('client-') ? '' : review.role })),
        ...additional.additionalClientReviews.map((review) => ({ id: review.id, name: review.name, role: '', location: review.location, avatar: '', rating: 5, text: review.text })),
        ...latest.latestClientReviews.map((review) => ({ id: review.id, name: review.name, role: review.position ?? '', location: review.location, avatar: '', rating: 5, text: review.text })),
        ...imported.importedClientReviews.map((review) => ({ id: review.id, name: review.name, role: review.position, location: review.location, avatar: '', rating: 5, text: review.text })),
        ...clients.clientReviews.map((review) => ({ id: review.id, name: review.name, role: '', location: review.location, avatar: '', rating: 5, text: review.text })),
        ...verified.verifiedCustomerReviews,
        ...verified2.secondVerifiedCustomerReviews,
        ...supabaseSnapshot.default.map((review) => ({ id: review.id, name: review.name, role: '', avatar: '', rating: review.rating, text: review.feedback })),
      ];

      const existingTexts = new Set(combined.map((review) => review.text.trim().toLocaleLowerCase()));
      const seenFiverr = new Set<string>();
      for (const review of fiverr.fiverrClientReviews) {
        const key = review.text.trim().toLocaleLowerCase();
        if (!key || existingTexts.has(key) || seenFiverr.has(key)) continue;
        seenFiverr.add(key);
        combined.push({ id: review.id, name: review.name, role: 'Fiverr review', location: review.location, avatar: '', rating: review.rating, text: review.text });
      }

      const seen = new Set<string>();
      const unique = combined.filter((review) => {
        const key = review.text.trim().replace(/\\s+/g, ' ').toLocaleLowerCase();
        if (!key || seen.has(key)) return false;
        seen.add(key);
        return true;
      });

      if (!cancelled) {
        setCompleteTestimonials(unique);
        setVisibleReviewCount(Math.min(18, unique.length));
      }
    }).catch((error) => {
      console.error('Could not load the complete homepage review collection.', error);
    });

    return () => { cancelled = true; };
  }, [isVisible, completeTestimonials.length]);

  useEffect(() => {
    const carousel = carouselRef.current;
    const sentinel = loadMoreRef.current;
    if (!carousel || !sentinel || visibleReviewCount >= completeTestimonials.length) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisibleReviewCount((current) => Math.min(current + 24, completeTestimonials.length));
      }
    }, { root: carousel, rootMargin: '0px 420px 0px 0px', threshold: 0 });
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [completeTestimonials, visibleReviewCount]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    const supabase = await getSupabaseClient();
    if (!supabase) {
      setSubmitting(false);
      setError('Reviews are not connected yet. Please contact sales@fjxstudio.com to share your feedback.');
      return;
    }

    const { error: submitError } = await supabase.from('reviews').insert({
      name: name.trim(),
      company: company.trim() || null,
      rating,
      feedback: feedback.trim(),
      status: 'pending',
    });
    setSubmitting(false);

    if (submitError) {
      setError('We could not submit your review. Please try again in a moment.');
      return;
    }

    setSubmitted(true);
    setName('');
    setCompany('');
    setRating(5);
    setFeedback('');
  }

  return (
    <section id="testimonials" className="bg-charcoal-900 py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div
          ref={ref}
          className={`reveal mx-auto mb-8 sm:mb-10 max-w-2xl text-center ${isVisible ? 'is-visible' : ''}`}
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-parrot-400/20 px-4 py-2 text-sm font-medium text-parrot-300">
            <Star size={16} className="fill-parrot-400 text-parrot-400" />
            5-Star Client Reviews
          </div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            What Our Clients Say
          </h2>
          <p className="mt-4 text-lg text-charcoal-300">
            We're proud to have earned 5-star reviews from every client we've
            worked with. Here's what they have to say about FJX Studio.
          </p>
          <button
            type="button"
            onClick={() => { setShowForm((value) => !value); setSubmitted(false); setError(''); }}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-parrot-400 px-6 py-3 font-semibold text-charcoal-900 transition-colors hover:bg-parrot-300"
          >
            {showForm ? <X size={18} /> : <MessageSquarePlus size={18} />}
            {showForm ? 'Close Review Form' : 'Write a Review'}
          </button>
        </div>

        {showForm && (
          <div className="mx-auto mb-12 max-w-2xl rounded-2xl border border-charcoal-700 bg-charcoal-800 p-6 sm:p-8">
            {submitted ? (
              <div className="py-5 text-center" role="status">
                <CheckCircle2 size={42} className="mx-auto mb-4 text-parrot-400" />
                <h3 className="text-xl font-bold text-white">Thank you for your review!</h3>
                <p className="mt-2 text-charcoal-300">Your feedback has been submitted and will appear here after our team approves it.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 className="text-xl font-bold text-white">Share your experience</h3>
                  <p className="mt-1 text-sm text-charcoal-300">Tell others what it was like working with FJX Studio.</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-sm font-medium text-charcoal-200">
                    Your name *
                    <input
                      required maxLength={80} value={name} onChange={(event) => setName(event.target.value)}
                      className="mt-2 w-full rounded-xl border border-charcoal-600 bg-charcoal-900 px-4 py-3 text-white outline-none transition focus:border-parrot-400"
                      placeholder="Your name"
                    />
                  </label>
                  <label className="block text-sm font-medium text-charcoal-200">
                    Company / role
                    <input
                      maxLength={100} value={company} onChange={(event) => setCompany(event.target.value)}
                      className="mt-2 w-full rounded-xl border border-charcoal-600 bg-charcoal-900 px-4 py-3 text-white outline-none transition focus:border-parrot-400"
                      placeholder="Company or job title"
                    />
                  </label>
                </div>
                <fieldset>
                  <legend className="text-sm font-medium text-charcoal-200">Your rating *</legend>
                  <div className="mt-2 flex items-center gap-2" role="radiogroup" aria-label="Your rating">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <button
                        key={value} type="button" role="radio" aria-checked={rating === value}
                        aria-label={`${value} star${value === 1 ? '' : 's'}`}
                        onClick={() => setRating(value)}
                        className="rounded-md p-1 transition hover:scale-110 focus:outline-none focus:ring-2 focus:ring-parrot-400"
                      >
                        <Star size={28} className={value <= rating ? 'fill-parrot-400 text-parrot-400' : 'text-charcoal-500'} />
                      </button>
                    ))}
                    <span className="ml-2 text-sm text-charcoal-300">{rating} out of 5</span>
                  </div>
                </fieldset>
                <label className="block text-sm font-medium text-charcoal-200">
                  Your review *
                  <textarea
                    required minLength={10} maxLength={1500} rows={5} value={feedback}
                    onChange={(event) => setFeedback(event.target.value)}
                    className="mt-2 w-full resize-y rounded-xl border border-charcoal-600 bg-charcoal-900 px-4 py-3 text-white outline-none transition focus:border-parrot-400"
                    placeholder="Share details about your experience..."
                  />
                </label>
                {error && <p className="text-sm text-red-300" role="alert">{error}</p>}
                <button
                  type="submit" disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-xl bg-parrot-400 px-6 py-3 font-semibold text-charcoal-900 transition-colors hover:bg-parrot-300 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send size={17} />
                  {submitting ? 'Submitting...' : 'Submit Review'}
                </button>
                <p className="text-xs text-charcoal-400">Reviews are checked by our team before they are published.</p>
              </form>
            )}
          </div>
        )}

        <div className="mb-5 flex items-center justify-end gap-3">
          <button type="button" onClick={() => moveCarousel(-1)} aria-label="Previous client reviews" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-charcoal-600 text-white transition hover:border-parrot-400 hover:text-parrot-300 focus:outline-none focus:ring-2 focus:ring-parrot-400">
            <ChevronLeft size={21} />
          </button>
          <button type="button" onClick={() => moveCarousel(1)} aria-label="Next client reviews" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-charcoal-600 text-white transition hover:border-parrot-400 hover:text-parrot-300 focus:outline-none focus:ring-2 focus:ring-parrot-400">
            <ChevronRight size={21} />
          </button>
        </div>
        <div ref={carouselRef} aria-label="Client review carousel" className="homepage-review-carousel flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {(completeTestimonials.length > 0 ? completeTestimonials.slice(0, visibleReviewCount) : homepageTestimonials).map((testimonial, idx) => (
            <div key={testimonial.id} data-review-card="true" className="basis-full min-w-0 shrink-0 snap-start sm:basis-[calc(50%-12px)] lg:basis-[calc(33.333%-16px)]">
              <TestimonialCard testimonial={testimonial} index={idx} />
            </div>
          ))}
          {completeTestimonials.length > visibleReviewCount && (
            <div ref={loadMoreRef} aria-hidden="true" className="h-px w-px shrink-0 basis-px" />
          )}
        </div>
        <div className="mt-8 sm:mt-10 text-center">
          <a
            href="/reviews/"
            className="inline-flex items-center justify-center rounded-xl border border-parrot-400 px-6 py-3 font-semibold text-parrot-300 transition-colors hover:bg-parrot-400 hover:text-charcoal-900"
          >
            Show More Reviews
          </a>
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: TestimonialItem;
  index: number;
}) {
  const { ref, isVisible } = useReveal();
  const [avatarFailed, setAvatarFailed] = useState(false);

  return (
    <div
      ref={ref}
      className={`reveal rounded-2xl border border-charcoal-700/50 bg-charcoal-800 p-7 transition-all duration-500 hover:border-parrot-400/40 hover:bg-charcoal-800/80 ${
        isVisible ? 'is-visible' : ''
      }`}
      style={{ transitionDelay: `${Math.min(index, 5) * 70}ms` }}
    >
      <Quote size={32} className="mb-4 text-parrot-400/50" />
      <div className="mb-4 flex gap-0.5" role="img" aria-label={`${testimonial.rating} out of 5 stars`}>
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} size={16} aria-hidden="true" className="fill-parrot-400 text-parrot-400" />
        ))}
      </div>
      <div className="mb-3 inline-flex items-center gap-1.5 text-xs font-medium text-parrot-300"><BadgeCheck size={14} aria-hidden="true" /> Verified reviews</div>
      <p className="text-sm leading-relaxed text-charcoal-200">"{testimonial.text}"</p>
      <div className="mt-6 flex min-w-0 items-center gap-4">
        {testimonial.avatar && !avatarFailed ? (
          <img
            src={testimonial.avatar}
            alt={testimonial.name}
            className="h-12 w-12 rounded-full object-cover ring-2 ring-parrot-400/30"
            loading="lazy"
            onError={() => setAvatarFailed(true)}
          />
        ) : (
          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-parrot-400/20 font-display text-sm font-bold text-parrot-300 ring-2 ring-parrot-400/30"
            aria-hidden="true"
          >
            {getInitials(testimonial.name)}
          </div>
        )}
        <div>
          <div className="font-semibold text-white">{testimonial.name}</div>
          {testimonial.role && <div className="text-xs text-charcoal-400">{testimonial.role}</div>}
          {testimonial.location && <div className="mt-0.5 text-xs text-charcoal-500 break-words">{testimonial.location}</div>}
        </div>
      </div>
    </div>
  );
}
