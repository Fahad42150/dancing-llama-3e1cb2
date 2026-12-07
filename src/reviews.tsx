import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import ReviewsPage from './components/ReviewsPage';
import { CurrencyProvider } from './context/CurrencyContext';

const root = document.getElementById('root')!;
const pageMatch = window.location.pathname.match(/^\/reviews\/page\/(\d+)\/?$/);
const pageNumber = pageMatch ? Number(pageMatch[1]) : 1;
const app = (
  <StrictMode>
    <CurrencyProvider>
      <ReviewsPage pageNumber={pageNumber} />
    </CurrencyProvider>
  </StrictMode>
);

if (root.hasAttribute('data-prerendered')) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
