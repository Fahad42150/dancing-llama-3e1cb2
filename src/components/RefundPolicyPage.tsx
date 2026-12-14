import { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const sections = [
  { title: '1. General Refund Policy', content: 'FJX Studio provides customized, service-based eCommerce management, virtual assistant, website setup, product catalog management, and digital support services. Because these services involve allocating professional time and resources to each client, payments for work that has started are generally non-refundable, subject to applicable law and the terms below.' },
  { title: '2. Five-Working-Day Review Period', content: 'Clients have five (5) working days after delivery of completed work to review the deliverables and report any concerns in writing to sales@fjxstudio.com. Please identify the specific issue and explain how the delivered work differs from the requirements agreed in writing. FJX Studio will review valid concerns and make reasonable efforts to correct issues that fall within the original agreed scope. After the five-working-day review period expires, requests for refunds based on the delivered work will generally not be accepted, to the extent permitted by applicable law. Failure to provide feedback during this period will be treated as acceptance of the delivered work.' },
  { title: '3. Services Generally Not Refundable', content: 'Payments are generally non-refundable for completed or partially completed store setup and configuration, product uploads and catalog management, website design and development, platform customization, InkSoft, Shopify and WooCommerce support, virtual assistant hours already worked, monthly management services already started or delivered, consultation, research, custom design, and other work performed within the agreed scope.' },
  { title: '4. Cancellations', content: 'Clients may request cancellation in writing by emailing sales@fjxstudio.com. If cancellation is requested before work begins, FJX Studio may consider a refund, less any applicable non-recoverable transaction or administrative costs. If work has started, the client remains responsible for work completed and resources reasonably committed up to the cancellation date.' },
  { title: '5. Revisions and Scope Changes', content: 'If a deliverable does not reasonably match the written project requirements, notify FJX Studio within the five-working-day review period. Reasonable corrections within the original scope will be addressed. New features, additional tasks, changed requirements, or requests outside the agreed scope may require a separate quote or additional payment.' },
  { title: '6. Recurring and Ongoing Services', content: 'Clients should request cancellation before the next billing cycle. Fees for hours already used, work already delivered, and billing periods already commenced are generally non-refundable, subject to applicable law and any written service agreement.' },
  { title: '7. Third-Party Fees', content: 'Fees charged directly by third-party platforms, payment processors, software providers, hosting companies, or other external providers are governed by those providers’ own terms and refund policies. FJX Studio cannot refund charges that it did not receive.' },
  { title: '8. How to Contact Us', content: 'For questions or to submit a refund or cancellation request, email sales@fjxstudio.com. Include your name, project or invoice reference, delivery date, and a clear explanation of the issue. FJX Studio will review the request and respond by email.' },
  { title: '9. Policy Acceptance and Updates', content: 'By purchasing or engaging FJX Studio for services, the client acknowledges having read this Refund Policy. FJX Studio may update this policy from time to time by publishing a revised version on this page. The version applicable to a particular purchase may also be affected by any separate written agreement with the client.' },
];

export default function RefundPolicyPage() {
  useEffect(() => {
    document.title = 'Refund Policy | FJX Studio';
    const description = 'Read the FJX Studio Refund Policy, including the five-working-day review period, cancellations, service eligibility, and refund requests.';
    let tag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!tag) { tag = document.createElement('meta'); tag.name = 'description'; document.head.appendChild(tag); }
    tag.content = description;
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="mx-auto max-w-4xl px-6 pb-20 pt-32">
        <header className="mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-parrot-700">FJX Studio</p>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-charcoal-900 sm:text-5xl">Refund Policy</h1>
          <p className="mt-4 text-sm text-charcoal-500">Effective date: December 14, 2026</p>
          <p className="mt-6 text-lg leading-relaxed text-charcoal-600">Our refund and cancellation terms for eCommerce management, virtual assistant, website, and digital support services.</p>
        </header>
        <div className="space-y-9">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="font-display text-xl font-bold text-charcoal-900">{section.title}</h2>
              <p className="mt-3 text-base leading-7 text-charcoal-600">{section.content}</p>
            </section>
          ))}
        </div>
        <p className="mt-10 text-sm leading-6 text-charcoal-500">This policy is subject to applicable consumer protection laws. Nothing in this policy limits rights that cannot legally be excluded.</p>
      </main>
      <Footer />
    </div>
  );
}
