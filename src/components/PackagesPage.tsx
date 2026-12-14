import { ArrowRight, CheckCircle2, Clock3 } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useCurrency } from '@/context/CurrencyContext';

const packages = [
  { hours: 5, price: 150, name: 'Starter', description: 'A focused block of support for quick updates and small tasks.' },
  { hours: 10, price: 300, name: 'Essential', description: 'Extra hands for regular store administration and content updates.' },
  { hours: 20, price: 700, name: 'Growth', description: 'Flexible support for ongoing improvements and a wider task list.' },
  { hours: 40, price: 1400, name: 'Professional', description: 'Dedicated time for substantial projects and recurring operations.' },
  { hours: 60, price: 2100, name: 'Extended', description: 'A larger allocation for busy stores and more involved workloads.' },
];

const included = [
  'eCommerce store and website updates',
  'Product uploads, listings and catalog maintenance',
  'Order, inventory and SKU administration',
  'Virtual assistant and general business support',
];

export default function PackagesPage() {
  const { formatPrice } = useCurrency();

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <section className="bg-parrot-50 px-6 pb-16 pt-32 lg:pb-20">
          <div className="mx-auto max-w-5xl text-center">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-parrot-800"><Clock3 size={16} /> Flexible hourly support</p>
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-charcoal-900 sm:text-5xl">eCommerce &amp; Virtual Assistant Packages</h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-charcoal-600">Choose an hourly package for professional eCommerce store management, product catalog updates, website support and virtual assistant services. Whether you need a quick update or a larger block of dedicated help, FJX Studio offers flexible options to match your workload.</p>
            <a href="#pricing" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-parrot-400 px-7 py-4 text-sm font-bold text-charcoal-900 shadow-parrot transition hover:-translate-y-0.5 hover:bg-parrot-500">Explore Hourly Packages <ArrowRight size={18} /></a>
          </div>
        </section>

        <section id="pricing" className="mx-auto max-w-7xl px-6 py-20 lg:py-24">
          <header className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-wider text-parrot-700">Simple, transparent pricing</p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-charcoal-900 sm:text-4xl">Choose the Right Hourly Package</h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal-500">Select the number of support hours that best fits your current priorities. All package prices below are listed in USD; your project requirements and deliverables are confirmed before work begins.</p>
          </header>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {packages.map((item) => {
              const subject = `Package Inquiry: ${item.name} (${item.hours} Hours)`;
              const body = `Hello FJX Studio,\n\nI am interested in the ${item.name} package (${item.hours} hours) priced at ${item.price} USD.\n\nPlease share the next steps.\n\nThank you.`;
              const mailtoHref = `mailto:sales@fjxstudio.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
              const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent('sales@fjxstudio.com')}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

              return (
                <article key={item.hours} className="flex flex-col rounded-3xl border border-charcoal-100 bg-white p-7 shadow-soft transition hover:-translate-y-1 hover:border-parrot-300 hover:shadow-card-hover">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-parrot-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-parrot-800">{item.name}</span>
                    <span className="text-sm font-semibold text-charcoal-500">{item.hours} hours</span>
                  </div>
                  <div className="mt-6 font-display text-4xl font-extrabold tracking-tight text-charcoal-900">{formatPrice(item.price)}</div>
                  <p className="mt-3 min-h-12 text-sm leading-relaxed text-charcoal-500">{item.description}</p>
                  <a
                    href={mailtoHref}
                    onClick={(event) => {
                      if (window.matchMedia('(min-width: 768px)').matches) {
                        event.preventDefault();
                        window.open(gmailHref, '_blank', 'noopener,noreferrer');
                      }
                    }}
                    className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-parrot-400 px-5 py-3.5 text-sm font-bold text-charcoal-900 transition hover:bg-parrot-500"
                  >
                    Choose This Package <ArrowRight size={17} />
                  </a>
                </article>
              );
            })}
          </div>
          <p className="mt-7 text-center text-sm text-charcoal-500">Prices are in USD. Any applicable scope, scheduling and project details will be confirmed with you before work starts.</p>
        </section>

        <section className="bg-charcoal-900 px-6 py-20 text-white lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-wider text-parrot-400">What we can help with</p>
              <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Practical Support for Your Online Business</h2>
              <p className="mt-5 text-base leading-relaxed text-charcoal-200">Use your package hours for the tasks that keep your online business moving. Our team can assist with eCommerce administration, store updates and day-to-day virtual support across your agreed workflow.</p>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {included.map((item) => <li key={item} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-relaxed text-charcoal-100"><CheckCircle2 className="mt-0.5 shrink-0 text-parrot-400" size={19} />{item}</li>)}
            </ul>
          </div>
        </section>

        <section className="px-6 py-20 lg:py-24">
          <div className="mx-auto max-w-4xl rounded-3xl border border-parrot-200 bg-parrot-50 px-7 py-12 text-center sm:px-12">
            <p className="mb-3 text-sm font-bold uppercase tracking-wider text-parrot-800">Larger projects and ongoing support</p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-charcoal-900 sm:text-4xl">Need More Than 60 Hours?</h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-charcoal-600">If your project requires more than the packages listed above, or you need continuous monthly support, please contact us. We’ll discuss your workload, priorities, timeline and preferred arrangement, then prepare a custom proposal for your business.</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a href="mailto:sales@fjxstudio.com?subject=Custom%20or%20Ongoing%20Work%20Inquiry" className="inline-flex items-center justify-center gap-2 rounded-xl bg-parrot-400 px-7 py-4 text-sm font-bold text-charcoal-900 transition hover:bg-parrot-500">Discuss Custom Work <ArrowRight size={18} /></a>
              <a href="/#contact" className="inline-flex items-center justify-center rounded-xl border border-charcoal-300 bg-white px-7 py-4 text-sm font-bold text-charcoal-800 transition hover:border-parrot-500 hover:bg-parrot-50">Contact FJX Studio</a>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-6 pb-20">
          <h2 className="font-display text-2xl font-extrabold text-charcoal-900">Frequently Asked Questions About Our Packages</h2>
          <div className="mt-7 grid gap-6 md:grid-cols-2">
            <article><h3 className="font-bold text-charcoal-900">What can I use the hours for?</h3><p className="mt-2 text-sm leading-relaxed text-charcoal-500">Hours can be allocated to agreed eCommerce store management, product uploads, catalog updates, website administration and virtual assistant tasks.</p></article>
            <article><h3 className="font-bold text-charcoal-900">Can I request a custom package?</h3><p className="mt-2 text-sm leading-relaxed text-charcoal-500">Yes. Contact us if your workload does not fit these options, especially for projects above 60 hours or ongoing monthly support.</p></article>
            <article><h3 className="font-bold text-charcoal-900">Are the package prices in US dollars?</h3><p className="mt-2 text-sm leading-relaxed text-charcoal-500">Yes. The listed package prices are in USD. Contact FJX Studio if you have questions about your project quote.</p></article>
            <article><h3 className="font-bold text-charcoal-900">How do I get started?</h3><p className="mt-2 text-sm leading-relaxed text-charcoal-500">Email your selected package and a brief description of the tasks you need help with. We will discuss scope and next steps with you.</p></article>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
