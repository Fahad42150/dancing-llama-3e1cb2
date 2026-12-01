import { Award, Globe, Package, ClipboardCheck } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

const strengths = [
  { icon: Award, value: 'InkSoft', label: 'Primary platform focus' },
  { icon: Globe, value: 'USA + Canada', label: 'Markets supported' },
  { icon: Package, value: 'Catalogs', label: 'Products, variants & listings' },
  { icon: ClipboardCheck, value: 'Daily', label: 'Store operations support' },
];

export default function About() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="about" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <div className="relative order-2 lg:order-1">
            <div className="flex w-full items-center justify-center overflow-hidden rounded-3xl border border-charcoal-100 bg-white p-3 shadow-card">
              <img
                src="https://images.pexels.com/photos/41108027/pexels-photo-41108027.jpeg?auto=compress&cs=tinysrgb&w=640&q=75"
                alt="FJX Studio supporting eCommerce store operations"
                className="block h-auto max-h-[520px] w-full object-contain"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="absolute -bottom-5 -right-5 hidden h-32 w-32 rounded-2xl bg-parrot-400/20 backdrop-blur-sm sm:block" />
            <div className="absolute -top-5 -left-5 hidden h-24 w-24 rounded-full border-4 border-parrot-200 sm:block" />
          </div>

          <div
            ref={ref}
            className={`reveal order-1 lg:order-2 ${isVisible ? 'is-visible' : ''}`}
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-parrot-50 px-4 py-2 text-sm font-medium text-parrot-700">
              About FJX Studio
            </div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-charcoal-900 sm:text-4xl">
              eCommerce Store Management, Product SKUs & Catalog Management, and Virtual Assistant Services in the USA and Canada
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-charcoal-500">
              Since 2014, FJX Studio has delivered eCommerce store management,
              online store administration, product catalog management and
              virtual assistant services to businesses throughout the United
              States and Canada. We support online retailers, eCommerce brands,
              apparel businesses and organizations with the day-to-day work
              involved in keeping their online stores accurate, organized and
              up to date.
            </p>
            <p className="mt-4 text-base leading-relaxed text-charcoal-500">
              Our team works across Shopify, WooCommerce, Wix, InkSoft,
              Chipply, OrderMyGear, other custom eCommerce platforms and
              online marketplaces. Support is adapted to each client's
              platform, procedures and business requirements.
            </p>
            <p className="mt-4 text-base leading-relaxed text-charcoal-500">
              Our services include eCommerce order management, order
              processing and order status updates; returns coordination;
              product uploads, product listing creation and catalog
              maintenance; product information, descriptions, images and
              design updates; inventory updates and SKU management; and
              website content and store updates. We also provide bookkeeping
              and accounting assistance, social media management, data entry,
              general administrative support and virtual assistant services.
            </p>
            <p className="mt-4 text-base leading-relaxed text-charcoal-500">
              In addition to these core services, we can assist with other
              reasonable tasks assigned by clients as part of their
              eCommerce operations and ongoing business support. Whether you
              need help with a one-time project or regular day-to-day tasks,
              FJX Studio provides flexible remote assistance based on your
              workflow and priorities.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-4">
              {strengths.map((strength) => {
                const Icon = strength.icon;
                return (
                  <div
                    key={strength.label}
                    className="rounded-2xl border border-charcoal-100 bg-white p-5 text-center shadow-soft transition-all hover:shadow-card hover:-translate-y-0.5"
                  >
                    <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-parrot-100">
                      <Icon size={20} className="text-parrot-600" />
                    </div>
                    <div className="font-display text-lg font-extrabold text-charcoal-900">
                      {strength.value}
                    </div>
                    <div className="mt-1 text-xs text-charcoal-500">{strength.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
