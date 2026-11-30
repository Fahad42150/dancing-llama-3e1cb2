import { ExternalLink, FolderGit2, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { stores } from '@/data/content';

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-white pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-6">
        <a href="/" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-charcoal-500 transition-colors hover:text-charcoal-900">
          <ArrowLeft size={16} /> Back to Home
        </a>
        <div className="mb-14 max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-parrot-50 px-4 py-2 text-sm font-medium text-parrot-700">
            <FolderGit2 size={16} /> FJX Studio Portfolio
          </div>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-charcoal-900 sm:text-5xl">
            Selected Store Projects
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-charcoal-500">
            Explore a selection of InkSoft storefronts where our work has included product uploads,
            catalog organization, storefront setup and product customization. Each link opens the
            customer-facing store; our project scope varied by client.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {stores.map((store) => <PortfolioCard key={store.id} store={store} />)}
        </div>
        <div className="mt-16 rounded-3xl bg-charcoal-900 px-8 py-10 text-center sm:px-12">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">Have a store project in mind?</h2>
          <p className="mx-auto mt-3 max-w-xl text-charcoal-300">Talk with FJX Studio about InkSoft store setup, product catalog support and ongoing eCommerce operations.</p>
          <a href="/#contact" className="mt-7 inline-flex rounded-xl bg-parrot-400 px-6 py-3.5 text-sm font-bold text-charcoal-900 transition-colors hover:bg-parrot-500">Discuss Your Project</a>
        </div>
      </div>
    </main>
  );
}

function PortfolioCard({ store }: { store: (typeof stores)[number] }) {
  const [imageFailed, setImageFailed] = useState(false);
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-charcoal-100 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
      <div className="relative h-60 overflow-hidden bg-charcoal-900">
        {store.image && !imageFailed ? (
          <img src={store.image} alt={`${store.name} storefront screenshot`} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" onError={() => setImageFailed(true)} />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-white">
            <ShoppingBag size={36} className="text-parrot-400" />
            <span className="font-display text-2xl font-extrabold">{store.name}</span>
          </div>
        )}
        <span className="absolute left-4 top-4 rounded-lg bg-white/90 px-3 py-1.5 text-xs font-semibold text-charcoal-800 backdrop-blur-sm">{store.category}</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h2 className="font-display text-xl font-bold text-charcoal-900">{store.name}</h2>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal-500">{store.description}</p>
        <a href={store.liveUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-charcoal-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-parrot-400 hover:text-charcoal-900">
          View Live Store <ExternalLink size={16} />
        </a>
      </div>
    </article>
  );
}
