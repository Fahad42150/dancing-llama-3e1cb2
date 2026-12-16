import { Mail, MapPin } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';
import InquiryForm from '@/components/InquiryForm';

const EMAIL_ADDRESS = 'sales@fjxstudio.com';
const EMAIL_HREF = 'mailto:sales@fjxstudio.com?subject=Project%20Inquiry%20-%20FJX%20Studio';

export default function Contact() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="contact-form" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div
          ref={ref}
          className={`reveal mb-14 max-w-2xl ${isVisible ? 'is-visible' : ''}`}
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-parrot-50 px-4 py-2 text-sm font-medium text-parrot-700">
            Get In Touch
          </div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-charcoal-900 sm:text-4xl">
            Let's Build Your Store Together
          </h2>
          <p className="mt-4 text-lg text-charcoal-500">
            Tell us about your platform, project requirements and preferred workflow. Submit an inquiry directly to FJX Studio.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr]">
          <div className="rounded-3xl border border-charcoal-100 bg-parrot-50 p-8"><InquiryForm /></div>
          <div className="flex flex-col items-start rounded-3xl border border-charcoal-100 bg-charcoal-50 p-8">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-parrot-100"><MapPin size={26} className="text-parrot-600" /></div>
            <h3 className="font-display text-xl font-bold text-charcoal-900">Business Details</h3>
            <ul className="mt-4 space-y-3 text-sm text-charcoal-600"><li className="flex items-center gap-3"><Mail size={18} className="shrink-0 text-parrot-500" /><a href="mailto:sales@fjxstudio.com">sales@fjxstudio.com</a></li><li className="flex items-center gap-3"><MapPin size={18} className="shrink-0 text-parrot-500" />Serving USA &amp; Canadian Markets</li></ul>
          </div>
        </div>
      </div>
    </section>
  );
}
