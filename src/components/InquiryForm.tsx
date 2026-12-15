import { useState, type FormEvent } from 'react';

const ENDPOINT = 'https://olqkgonzcpcxfsbgciqb.supabase.co/functions/v1/send-inquiry';

export default function InquiryForm() {
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries());
    setSending(true);
    setStatus('');
    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, page_url: window.location.href }),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.error || 'Unable to send your inquiry.');
      form.reset();
      setStatus(result.message || 'Thank you. Your inquiry has been sent.');
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Unable to send your inquiry. Please email sales@fjxstudio.com.');
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-3 sm:grid-cols-2" aria-label="Project inquiry form">
      <label className="text-sm font-medium text-charcoal-700">Name
        <input required name="name" maxLength={100} autoComplete="name" className="mt-1 w-full rounded-lg border border-charcoal-200 bg-white px-3 py-2.5" />
      </label>
      <label className="text-sm font-medium text-charcoal-700">Email
        <input required type="email" name="email" maxLength={254} autoComplete="email" className="mt-1 w-full rounded-lg border border-charcoal-200 bg-white px-3 py-2.5" />
      </label>
      <label className="text-sm font-medium text-charcoal-700">Country
        <input required name="country" maxLength={100} autoComplete="country-name" placeholder="Your country" className="mt-1 w-full rounded-lg border border-charcoal-200 bg-white px-3 py-2.5" />
      </label>
      <label className="text-sm font-medium text-charcoal-700">Subject
        <input required name="subject" maxLength={140} className="mt-1 w-full rounded-lg border border-charcoal-200 bg-white px-3 py-2.5" />
      </label>
      <label className="text-sm font-medium text-charcoal-700 sm:col-span-2">How can we help?
        <textarea required name="message" minLength={10} maxLength={4000} rows={4} className="mt-1 w-full rounded-lg border border-charcoal-200 bg-white px-3 py-2.5" />
      </label>
      <label className="hidden" aria-hidden="true">Leave this field empty<input name="company_website" tabIndex={-1} autoComplete="off" /></label>
      <div className="sm:col-span-2 flex flex-wrap items-center gap-3">
        <button type="submit" disabled={sending} className="rounded-xl bg-charcoal-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-charcoal-700 disabled:cursor-wait disabled:opacity-60">
          {sending ? 'Sending…' : 'Submit Inquiry'}
        </button>
        <span role="status" aria-live="polite" className="text-sm text-charcoal-600">{status}</span>
      </div>
    </form>
  );
}
