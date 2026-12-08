import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export const CURRENCY_OPTIONS = [
  { code: 'USD', label: 'USD — US Dollar' },
  { code: 'CAD', label: 'CAD — Canadian Dollar' },
  { code: 'PKR', label: 'PKR — Pakistani Rupee' },
  { code: 'GBP', label: 'GBP — British Pound (£)' },
  { code: 'EUR', label: 'EUR — Euro' },
  { code: 'AUD', label: 'AUD — Australian Dollar' },
  { code: 'NZD', label: 'NZD — New Zealand Dollar' },
  { code: 'BGN', label: 'BGN — Bulgarian Lev (historical reference)' },
  { code: 'CZK', label: 'CZK — Czech Koruna' },
  { code: 'DKK', label: 'DKK — Danish Krone' },
  { code: 'HUF', label: 'HUF — Hungarian Forint' },
  { code: 'PLN', label: 'PLN — Polish Złoty' },
  { code: 'RON', label: 'RON — Romanian Leu' },
  { code: 'SEK', label: 'SEK — Swedish Krona' },
] as const;

export type CurrencyCode = (typeof CURRENCY_OPTIONS)[number]['code'];

type CurrencyContextValue = {
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;
  formatPrice: (amountInUsd: number) => string;
  ratesReady: boolean;
};

const CurrencyContext = createContext<CurrencyContextValue | null>(null);
const STORAGE_KEY = 'fjxstudio-display-currency';

const COUNTRY_CURRENCY: Record<string, CurrencyCode> = {
  US: 'USD', CA: 'CAD', PK: 'PKR', GB: 'GBP', AU: 'AUD', NZ: 'NZD',
  IE: 'EUR', DE: 'EUR', FR: 'EUR', ES: 'EUR', IT: 'EUR',
  NL: 'EUR', BE: 'EUR', AT: 'EUR', PT: 'EUR', FI: 'EUR',
  GR: 'EUR', LU: 'EUR', SK: 'EUR', SI: 'EUR', EE: 'EUR',
  LV: 'EUR', LT: 'EUR', CY: 'EUR', MT: 'EUR', HR: 'EUR',
  BG: 'EUR', CZ: 'CZK', DK: 'DKK', HU: 'HUF', PL: 'PLN', RO: 'RON', SE: 'SEK',
};

type ExchangeRateResponse = {
  result?: string;
  rates?: Partial<Record<CurrencyCode, number>>;
};

type GeoResponse = {
  country_code?: string;
};

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>('USD');
  const [locale, setLocale] = useState('en');
  const [rates, setRates] = useState<Partial<Record<CurrencyCode, number>>>({ USD: 1 });
  const [ratesReady, setRatesReady] = useState(false);

  useEffect(() => {
    let active = true;
    let timeoutHandle: number | undefined;
    let idleHandle: number | undefined;

    const syncInternationalPreferences = (event?: Event) => {
      const detail = (event as CustomEvent<{ currency?: string; language?: string }> | undefined)?.detail;
      const storedCurrency = detail?.currency ?? window.localStorage.getItem(STORAGE_KEY);
      const storedLocale = detail?.language ?? window.localStorage.getItem('fjx-language-locale') ?? window.localStorage.getItem('fjx-language');
      if (CURRENCY_OPTIONS.some((option) => option.code === storedCurrency)) setCurrencyState(storedCurrency as CurrencyCode);
      if (storedLocale) setLocale(storedLocale);
    };
    syncInternationalPreferences();
    window.addEventListener('fjx:international-preferences-changed', syncInternationalPreferences);

    const savedCurrency = window.localStorage.getItem(STORAGE_KEY);
    const validSavedCurrency = CURRENCY_OPTIONS.some((option) => option.code === savedCurrency);

    if (validSavedCurrency) {
      setCurrencyState(savedCurrency as CurrencyCode);
    }

    // Currency enrichment is non-essential for first paint. Start external
    // lookups only when the browser is idle, keeping them off the critical path.
    const loadCurrencyData = () => {
      if (!active) return;

      if (!validSavedCurrency) {
        fetch('https://ipapi.co/json/')
          .then((response) => {
            if (!response.ok) throw new Error('Country lookup failed');
            return response.json() as Promise<GeoResponse>;
          })
          .then((data) => {
            if (!active || !data.country_code) return;
            if (!window.localStorage.getItem(STORAGE_KEY)) {
              setCurrencyState(COUNTRY_CURRENCY[data.country_code.toUpperCase()] ?? 'USD');
            }
          })
          .catch(() => {
            // Keep USD as the safe default if country detection is unavailable.
          });
      }

      fetch('https://open.er-api.com/v6/latest/USD')
        .then((response) => {
          if (!response.ok) throw new Error('Exchange-rate lookup failed');
          return response.json() as Promise<ExchangeRateResponse>;
        })
        .then((data) => {
          if (!active || data.result !== 'success' || !data.rates) return;
          setRates(data.rates);
          setRatesReady(true);
        })
        .catch(() => {
          // If rates are unavailable, keep displaying the original USD price.
        });
    };

    const idleWindow = window as Window & {
      requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
      cancelIdleCallback?: (handle: number) => void;
    };
    if (idleWindow.requestIdleCallback) {
      idleHandle = idleWindow.requestIdleCallback(loadCurrencyData, { timeout: 8000 });
    } else {
      timeoutHandle = window.setTimeout(loadCurrencyData, 3500);
    }

    return () => {
      active = false;
      window.removeEventListener('fjx:international-preferences-changed', syncInternationalPreferences);
      if (idleHandle !== undefined) idleWindow.cancelIdleCallback?.(idleHandle);
      if (timeoutHandle !== undefined) window.clearTimeout(timeoutHandle);
    };
  }, []);

  const setCurrency = useCallback((nextCurrency: CurrencyCode) => {
    setCurrencyState(nextCurrency);
    window.localStorage.setItem(STORAGE_KEY, nextCurrency);
  }, []);

  const value = useMemo<CurrencyContextValue>(() => ({
    currency,
    setCurrency,
    ratesReady,
    formatPrice: (amountInUsd: number) => {
      const rate = rates[currency];
      const displayCurrency = rate ? currency : 'USD';
      const convertedAmount = rate ? amountInUsd * rate : amountInUsd;
      return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: displayCurrency,
        maximumFractionDigits: displayCurrency === 'PKR' ? 0 : 2,
      }).format(convertedAmount);
    },
  }), [currency, locale, rates, ratesReady, setCurrency]);

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) throw new Error('useCurrency must be used inside CurrencyProvider');
  return context;
}
