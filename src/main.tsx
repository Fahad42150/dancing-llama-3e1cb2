import { StrictMode, useEffect, useState } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import { CurrencyProvider } from './context/CurrencyContext';
import { LanguageProvider } from './context/LanguageContext';
import { Analytics } from '@vercel/analytics/react';

function ConsentAwareAnalytics() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const sync = () => {
      try {
        const saved = localStorage.getItem('fjx-cookie-consent');
        const consent = saved ? JSON.parse(saved) : null;
        setEnabled(Boolean(consent && consent.policyVersion === '1.1' && consent.analytics === true));
      } catch {
        setEnabled(false);
      }
    };
    sync();
    window.addEventListener('fjx:consent-updated', sync);
    return () => window.removeEventListener('fjx:consent-updated', sync);
  }, []);
  return enabled ? <Analytics /> : null;
}

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <CurrencyProvider>
      <LanguageProvider>
        <App />
        <ConsentAwareAnalytics />
      </LanguageProvider>
    </CurrencyProvider>
  </StrictMode>
);

if (root.hasAttribute('data-prerendered')) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
