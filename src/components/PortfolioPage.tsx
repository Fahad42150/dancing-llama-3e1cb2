import { useRef } from 'react';
import { ChevronLeft, ChevronRight, FolderGit2, Star } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { StoreCard } from '@/components/Portfolio';
import { stores } from '@/data/content';

export default function PortfolioPage() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const moveCarousel = (direction: -1 | 1) => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    const card = carousel.querySelector<HTMLElement>('[data-portfolio-card]');
    carousel.scrollBy({ left: direction * ((card?.getBoundingClientRect().width ?? carousel.clientWidth) + 32), behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 pb-20 pt-32 lg:pb-28">
        <header className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-parrot-50 px-4 py-2 text-sm font-medium text-parrot-700">
            <FolderGit2 size={16} />
            Our Portfolio
          </div>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-charcoal-900 sm:text-5xl">
            InkSoft Stores We've Worked On
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-charcoal-500">
            Explore examples of InkSoft store projects involving product uploads, catalog organization, storefront setup and product customization. Open a project to visit its customer-facing store; project scope varies by client.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-charcoal-500">
            <Star size={16} className="fill-parrot-400 text-parrot-400" />
            {stores.length} featured projects
          </p>
        </header>

        <section aria-label="All portfolio projects">
          <div className="mb-5 flex items-center justify-end gap-3">
            <button type="button" onClick={() => moveCarousel(-1)} aria-label="Previous portfolio projects" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-charcoal-200 text-charcoal-800 transition hover:border-parrot-500 hover:bg-parrot-50 focus:outline-none focus:ring-2 focus:ring-parrot-500">
              <ChevronLeft size={21} />
            </button>
            <button type="button" onClick={() => moveCarousel(1)} aria-label="Next portfolio projects" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-charcoal-200 text-charcoal-800 transition hover:border-parrot-500 hover:bg-parrot-50 focus:outline-none focus:ring-2 focus:ring-parrot-500">
              <ChevronRight size={21} />
            </button>
          </div>
          <div ref={carouselRef} aria-label="All portfolio projects" className="flex snap-x snap-mandatory gap-8 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {stores.map((store, index) => (
              <div key={store.id} data-portfolio-card className="basis-full min-w-0 shrink-0 snap-start sm:basis-[calc(50%-16px)] lg:basis-[calc(33.333%-21.34px)]">
                <StoreCard store={store} index={index} />
              </div>
            ))}
          </div>
        </section>

        <div className="mt-16 text-center">
          <a href="/#contact" className="inline-flex items-center rounded-xl bg-parrot-400 px-7 py-4 text-sm font-bold text-charcoal-900 shadow-parrot transition-all hover:-translate-y-0.5 hover:bg-parrot-500">
            Discuss Your Project
          </a>
        </div>
      </main>
      <Footer />
    </div>
  );
}
