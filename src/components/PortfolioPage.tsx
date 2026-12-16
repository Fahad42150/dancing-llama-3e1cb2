import { FolderGit2, Star } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import About from '@/components/About';
import Pricing from '@/components/Pricing';
import Testimonials from '@/components/Testimonials';
import Team from '@/components/Team';
import ClientLogoCarousel from '@/components/ClientLogoCarousel';
import Contact from '@/components/Contact';
import { StoreCard } from '@/components/Portfolio';
import { stores } from '@/data/content';

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-32">
        <div className="mx-auto max-w-7xl px-6 pb-20 lg:pb-28">
          <header className="mx-auto mb-12 max-w-3xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-parrot-50 px-4 py-2 text-sm font-medium text-parrot-700">
              <FolderGit2 size={16} />
              Our Portfolio
            </div>
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-charcoal-900 sm:text-5xl">
              InkSoft Stores We've Worked On
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-charcoal-500">
              Explore a collection of distinct team, school, organization and business storefronts. Each project has its own audience, merchandise focus and store identity.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-charcoal-500">
              <Star size={16} className="fill-parrot-400 text-parrot-400" />
              {stores.length} featured projects
            </p>
          </header>

          <section id="portfolio" aria-label="All portfolio projects" className="portfolio-page-grid grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {stores.map((store, index) => (
              <div key={store.id} className="min-w-0">
                <StoreCard store={store} index={index} reveal={false} />
              </div>
            ))}
          </section>

          <div className="mt-16 text-center">
            <a href="#contact" className="inline-flex items-center rounded-xl bg-parrot-400 px-7 py-4 text-sm font-bold text-charcoal-900 shadow-parrot transition-all hover:-translate-y-0.5 hover:bg-parrot-500">
              Discuss Your Project
            </a>
          </div>
        </div>

        <About />
        <Pricing />
        <ClientLogoCarousel />
        <Testimonials />
        <Team />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
