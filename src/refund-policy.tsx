import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import RefundPolicyPage from './components/RefundPolicyPage';
import { CurrencyProvider } from './context/CurrencyContext';
import { LanguageProvider } from './context/LanguageContext';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <CurrencyProvider>
      <LanguageProvider>
        <RefundPolicyPage />
      </LanguageProvider>
    </CurrencyProvider>
  </StrictMode>
);

if (root.hasAttribute('data-prerendered')) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
