import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import { CurrencyProvider } from './context/CurrencyContext';
import { Analytics } from '@vercel/analytics/react';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <CurrencyProvider>
      <App />
      {(() => {\n        try {\n          const saved = localStorage.getItem('fjx-cookie-consent');\n          const preferences = saved ? JSON.parse(saved) : null;\n          return preferences?.analytics ? <Analytics /> : null;\n        } catch { return null; }\n      })()}
    </CurrencyProvider>
  </StrictMode>
);

if (root.hasAttribute('data-prerendered')) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
