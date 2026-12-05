import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ClientLogoCarousel from '@/components/ClientLogoCarousel';
import About from '@/components/About';
import FjxStudioVideo from '@/components/FjxStudioVideo';
import Services from '@/components/Services';
import Portfolio from '@/components/Portfolio';
import PortfolioPage from '@/components/PortfolioPage';
import Pricing from '@/components/Pricing';
import Testimonials from '@/components/Testimonials';
import Team from '@/components/Team';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ReviewsPage from '@/components/ReviewsPage';
import PrivacyPolicyPage from '@/components/PrivacyPolicyPage';

export default function App() {
  const pathname = typeof window === 'undefined' ? '/' : window.location.pathname.replace(/\/+$/, '');
  if (pathname === '/reviews') return <ReviewsPage />;
  if (pathname === '/privacy-policy') return <PrivacyPolicyPage />;

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <FjxStudioVideo />
        <About />
        <Services />
        <Portfolio />
        <Pricing />
        <ClientLogoCarousel />
        <Testimonials />
        <Team />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
