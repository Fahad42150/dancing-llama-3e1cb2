import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { useCurrency, CURRENCY_OPTIONS, type CurrencyCode } from '@/context/CurrencyContext';

const COUNTRIES = [
  { code: 'US', name: 'United States', currency: 'USD' as CurrencyCode },
  { code: 'CA', name: 'Canada', currency: 'CAD' as CurrencyCode },
  { code: 'PK', name: 'Pakistan', currency: 'PKR' as CurrencyCode },
  { code: 'GB', name: 'United Kingdom', currency: 'GBP' as CurrencyCode },
  { code: 'IE', name: 'Ireland', currency: 'EUR' as CurrencyCode },
  { code: 'DE', name: 'Germany', currency: 'EUR' as CurrencyCode },
  { code: 'FR', name: 'France', currency: 'EUR' as CurrencyCode },
  { code: 'ES', name: 'Spain', currency: 'EUR' as CurrencyCode },
  { code: 'IT', name: 'Italy', currency: 'EUR' as CurrencyCode },
  { code: 'AU', name: 'Australia', currency: 'AUD' as CurrencyCode },
  { code: 'NZ', name: 'New Zealand', currency: 'NZD' as CurrencyCode },
];

const LANGUAGE_OPTIONS = [
  { code: 'en', label: 'English', dir: 'ltr' },
  { code: 'fr', label: 'Français', dir: 'ltr' },
  { code: 'es', label: 'Español', dir: 'ltr' },
  { code: 'ar', label: 'العربية', dir: 'rtl' },
] as const;

type Consent = { necessary: true; analytics: boolean; marketing: boolean };

function readConsent(): Consent | null {\n  if (typeof window === 'undefined') return null;\n  try {
    const saved = localStorage.getItem('fjx-cookie-consent');
    return saved ? JSON.parse(saved) as Consent : null;
  } catch {
    return null;
  }
}

export default function InternationalExperience() {
  const { currency, setCurrency } = useCurrency();
  const [country, setCountry] = useState('US');
  const [language, setLanguage] = useState('en');
  const [amount, setAmount] = useState('100');
  const [fromCurrency, setFromCurrency] = useState<CurrencyCode>('USD');
  const [toCurrency, setToCurrency] = useState<CurrencyCode>(currency);
  const [rates, setRates] = useState<Partial<Record<CurrencyCode, number>>>({ USD: 1 });
  const [rateDate, setRateDate] = useState('');
  const [consent, setConsent] = useState<Consent | null>(() => readConsent());
  const [showPreferences, setShowPreferences] = useState(false);
  const [analyticsAllowed, setAnalyticsAllowed] = useState(false);
  const [marketingAllowed, setMarketingAllowed] = useState(false);
  const [inquiryStatus, setInquiryStatus] = useState('');

  useEffect(() => {
    let active = true;
    const storedCountry = localStorage.getItem('fjx-country');
    if (storedCountry && COUNTRIES.some((item) => item.code === storedCountry)) {
      setCountry(storedCountry);
    } else {
      fetch('https://ipapi.co/json/')
        .then((response) => response.ok ? response.json() : Promise.reject())
        .then((data: { country_code?: string }) => {
          if (!active || !data.country_code) return;
          const match = COUNTRIES.find((item) => item.code === data.country_code);
          if (match) {
            setCountry(match.code);
            setCurrency(match.currency);
            localStorage.setItem('fjx-country', match.code);
          }
        }).catch(() => undefined);
    }
    fetch('https://open.er-api.com/v6/latest/USD')
      .then((response) => response.ok ? response.json() : Promise.reject())
      .then((data: { result?: string; rates?: Partial<Record<CurrencyCode, number>>; time_last_update_utc?: string }) => {
        if (!active || data.result !== 'success' || !data.rates) return;
        setRates(data.rates);
        setRateDate(data.time_last_update_utc ?? '');
      }).catch(() => undefined);
    const savedLanguage = localStorage.getItem('fjx-language');
    if (savedLanguage && LANGUAGE_OPTIONS.some((item) => item.code === savedLanguage)) setLanguage(savedLanguage);
    return () => { active = false; };
  }, [setCurrency]);

  useEffect(() => {
    const selected = LANGUAGE_OPTIONS.find((item) => item.code === language);
    document.documentElement.lang = language;
    document.documentElement.dir = selected?.dir ?? 'ltr';
    localStorage.setItem('fjx-language', language);
  }, [language]);

  useEffect(() => {
    setToCurrency(currency);
  }, [currency]);

  const converted = useMemo(() => {
    const value = Number(amount);
    const sourceRate = rates[fromCurrency];
    const targetRate = rates[toCurrency];
    if (!Number.isFinite(value) || !sourceRate || !targetRate) return null;
    return value / sourceRate * targetRate;
  }, [amount, fromCurrency, toCurrency, rates]);

  function chooseCountry(code: string) {
    const selected = COUNTRIES.find((item) => item.code === code);
    if (!selected) return;
    setCountry(code);
    setCurrency(selected.currency);
    localStorage.setItem('fjx-country', code);
  }

  function saveConsent(next: Consent) {
    localStorage.setItem('fjx-cookie-consent', JSON.stringify(next));
    setConsent(next);
    setShowPreferences(false);
    window.dispatchEvent(new CustomEvent('fjx:consent-updated', { detail: next }));
  }

  function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') ?? '').trim();
    const email = String(form.get('email') ?? '').trim();
    const subject = String(form.get('subject') ?? '').trim();
    const message = String(form.get('message') ?? '').trim();
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nCountry: ${country}\nPreferred currency: ${currency}\n\n${message}`);
    window.location.href = `mailto:sales@fjxstudio.com?subject=${encodeURIComponent(subject || 'Website project inquiry')}&body=${body}`;
    setInquiryStatus('Your email app should open with your inquiry ready to send.');
  }

  return (
    <>
      <section aria-label="International settings and tools" className="border-y border-charcoal-100 bg-white px-6 py-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-lg font-bold text-charcoal-900">International preferences</h2>
            <p className="mt-1 text-sm text-charcoal-500">Choose your location, display currency and language.</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <label className="text-xs font-semibold text-charcoal-600">Country or region
                <select value={country} onChange={(event) => chooseCountry(event.target.value)} className="mt-1 w-full rounded-lg border border-charcoal-200 bg-white px-3 py-2.5 text-sm">
                  {COUNTRIES.map((item) => <option key={item.code} value={item.code}>{item.name}</option>)}
                </select>
              </label>
              <label className="text-xs font-semibold text-charcoal-600">Display currency
                <select value={currency} onChange={(event) => setCurrency(event.target.value as CurrencyCode)} className="mt-1 w-full rounded-lg border border-charcoal-200 bg-white px-3 py-2.5 text-sm">
                  {CURRENCY_OPTIONS.map((item) => <option key={item.code} value={item.code}>{item.code}</option>)}
                </select>
              </label>
              <label className="text-xs font-semibold text-charcoal-600">Language
                <select value={language} onChange={(event) => setLanguage(event.target.value)} className="mt-1 w-full rounded-lg border border-charcoal-200 bg-white px-3 py-2.5 text-sm">
                  {LANGUAGE_OPTIONS.map((item) => <option key={item.code} value={item.code}>{item.label}</option>)}
                </select>
              </label>
            </div>
            <p className="mt-2 text-xs text-charcoal-400">Language selection updates the document language and reading direction. Full translated page copy is a separate localization phase.</p>\n            {language === 'ar' && <p className="mt-2 text-sm text-charcoal-500" dir="rtl">تم تفعيل اتجاه العرض من اليمين إلى اليسار. المحتوى المترجم بالكامل قيد الإعداد.</p>}
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-charcoal-900">Currency converter</h2>
            <p className="mt-1 text-sm text-charcoal-500">Indicative conversion using the latest available reference rates.</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_1fr_1fr_auto] sm:items-end">
              <label className="text-xs font-semibold text-charcoal-600">Amount
                <input type="number" min="0" step="any" value={amount} onChange={(event) => setAmount(event.target.value)} className="mt-1 w-full rounded-lg border border-charcoal-200 px-3 py-2.5 text-sm" />
              </label>
              <label className="text-xs font-semibold text-charcoal-600">From
                <select value={fromCurrency} onChange={(event) => setFromCurrency(event.target.value as CurrencyCode)} className="mt-1 w-full rounded-lg border border-charcoal-200 bg-white px-3 py-2.5 text-sm">
                  {CURRENCY_OPTIONS.map((item) => <option key={item.code} value={item.code}>{item.code}</option>)}
                </select>
              </label>
              <label className="text-xs font-semibold text-charcoal-600">To
                <select value={toCurrency} onChange={(event) => setToCurrency(event.target.value as CurrencyCode)} className="mt-1 w-full rounded-lg border border-charcoal-200 bg-white px-3 py-2.5 text-sm">
                  {CURRENCY_OPTIONS.map((item) => <option key={item.code} value={item.code}>{item.code}</option>)}
                </select>
              </label>
              <div className="rounded-lg bg-parrot-50 px-4 py-2.5 text-sm font-bold text-charcoal-900" aria-live="polite">
                {converted === null ? 'Rate unavailable' : new Intl.NumberFormat(language, { style: 'currency', currency: toCurrency }).format(converted)}
              </div>
            </div>
            <p className="mt-2 text-xs text-charcoal-400">{rateDate ? `Rate reference: ${rateDate}. ` : ''}For reference only; proposals and invoices remain in USD.</p>
          </div>
        </div>
      </section>

      <section id="international-inquiry" className="bg-parrot-50 px-6 py-14">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-charcoal-900">International project inquiry</h2>
            <p className="mt-3 text-sm leading-6 text-charcoal-600">Tell us what you need and include your country and preferred contact details. Your email application will open with the inquiry prepared for sales@fjxstudio.com.</p>
            <p className="mt-4 text-sm text-charcoal-600">Your local timezone: <strong>{Intl.DateTimeFormat().resolvedOptions().timeZone}</strong></p>
            <p className="mt-1 text-xs text-charcoal-500">Displayed using your browser's timezone setting.</p>
          </div>
          <form onSubmit={submitInquiry} className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm font-medium text-charcoal-700">Name<input required name="name" maxLength={100} autoComplete="name" className="mt-1 w-full rounded-lg border border-charcoal-200 bg-white px-3 py-2.5" /></label>
            <label className="text-sm font-medium text-charcoal-700">Email<input required type="email" name="email" maxLength={254} autoComplete="email" className="mt-1 w-full rounded-lg border border-charcoal-200 bg-white px-3 py-2.5" /></label>
            <label className="text-sm font-medium text-charcoal-700 sm:col-span-2">Subject<input name="subject" maxLength={140} className="mt-1 w-full rounded-lg border border-charcoal-200 bg-white px-3 py-2.5" /></label>
            <label className="text-sm font-medium text-charcoal-700 sm:col-span-2">How can we help?<textarea required name="message" minLength={10} maxLength={4000} rows={4} className="mt-1 w-full rounded-lg border border-charcoal-200 bg-white px-3 py-2.5" /></label>
            <div className="sm:col-span-2 flex flex-wrap items-center gap-3">
              <button type="submit" className="rounded-xl bg-charcoal-900 px-6 py-3 text-sm font-semibold text-white hover:bg-charcoal-700">Prepare inquiry email</button>
              {inquiryStatus && <span role="status" className="text-xs text-charcoal-600">{inquiryStatus}</span>}
            </div>
          </form>
        </div>
      </section>

      <section id="privacy-controls" className="mx-auto max-w-7xl px-6 py-8">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-charcoal-100 p-5">
          <div><h2 className="font-semibold text-charcoal-900">Privacy and cookie preferences</h2><p className="mt-1 text-sm text-charcoal-500">Review or change your optional cookie choices at any time.</p></div>
          <button type="button" onClick={() => { const current = consent ?? { necessary: true, analytics: false, marketing: false }; setAnalyticsAllowed(current.analytics); setMarketingAllowed(current.marketing); setShowPreferences(true); }} className="rounded-lg border border-charcoal-300 px-4 py-2 text-sm font-semibold">Manage preferences</button>
        </div>
      </section>

      {!consent && !showPreferences && (
        <div role="dialog" aria-label="Cookie consent" aria-modal="false" className="fixed inset-x-4 bottom-4 z-[100] mx-auto max-w-3xl rounded-2xl border border-charcoal-200 bg-white p-5 shadow-2xl">
          <h2 className="font-display text-lg font-bold text-charcoal-900">Your privacy choices</h2>
          <p className="mt-2 text-sm leading-6 text-charcoal-600">We use necessary storage for site functionality. With your permission, analytics and marketing technologies may help us understand visits and support the website. You can accept, reject optional cookies, or customize your choices.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button onClick={() => saveConsent({ necessary: true, analytics: true, marketing: true })} className="rounded-lg bg-charcoal-900 px-4 py-2.5 text-sm font-semibold text-white">Accept all</button>
            <button onClick={() => saveConsent({ necessary: true, analytics: false, marketing: false })} className="rounded-lg border border-charcoal-300 px-4 py-2.5 text-sm font-semibold">Reject optional</button>
            <button onClick={() => setShowPreferences(true)} className="rounded-lg border border-charcoal-300 px-4 py-2.5 text-sm font-semibold">Customize</button>
          </div>
        </div>
      )}

      {showPreferences && (
        <div role="dialog" aria-label="Cookie preference settings" aria-modal="true" className="fixed inset-0 z-[110] flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <h2 className="font-display text-xl font-bold text-charcoal-900">Cookie preferences</h2>
            <p className="mt-2 text-sm text-charcoal-600">Necessary storage is always enabled. Choose whether to allow optional categories.</p>
            <div className="mt-5 space-y-4">
              <div className="flex items-center justify-between"><div><p className="font-semibold text-charcoal-800">Necessary</p><p className="text-xs text-charcoal-500">Required for core site functions.</p></div><span className="text-sm font-semibold">Always on</span></div>
              <label className="flex items-center justify-between gap-4"><span><span className="block font-semibold text-charcoal-800">Analytics</span><span className="text-xs text-charcoal-500">Helps us understand site usage.</span></span><input type="checkbox" checked={analyticsAllowed} onChange={(event) => setAnalyticsAllowed(event.target.checked)} /></label>
              <label className="flex items-center justify-between gap-4"><span><span className="block font-semibold text-charcoal-800">Marketing and chat</span><span className="text-xs text-charcoal-500">Enables optional marketing and chat services.</span></span><input type="checkbox" checked={marketingAllowed} onChange={(event) => setMarketingAllowed(event.target.checked)} /></label>
            </div>
            <div className="mt-6 flex flex-wrap justify-end gap-2">
              <button onClick={() => setShowPreferences(false)} className="rounded-lg border border-charcoal-300 px-4 py-2 text-sm">Cancel</button>
              <button onClick={() => saveConsent({ necessary: true, analytics: analyticsAllowed, marketing: marketingAllowed })} className="rounded-lg bg-charcoal-900 px-4 py-2 text-sm font-semibold text-white">Save preferences</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
