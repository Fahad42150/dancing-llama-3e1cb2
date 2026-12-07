import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import PortfolioPage from './components/PortfolioPage';
import { CurrencyProvider } from './context/CurrencyContext';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <CurrencyProvider>
      <PortfolioPage />
    </CurrencyProvider>
  </StrictMode>
);

if (root.hasAttribute('data-prerendered')) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
