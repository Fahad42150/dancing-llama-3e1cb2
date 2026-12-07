import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import PackagesPage from './components/PackagesPage';
import { CurrencyProvider } from './context/CurrencyContext';
import { LanguageProvider } from './context/LanguageContext';

const root = document.getElementById('root')!;
const app = <StrictMode><CurrencyProvider><LanguageProvider><PackagesPage /></LanguageProvider></CurrencyProvider></StrictMode>;
if (root.hasAttribute('data-prerendered')) hydrateRoot(root, app);
else createRoot(root).render(app);
