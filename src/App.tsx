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

export default function App() {
  if (window.location.pathname.replace(/\/+$/, '') === '/reviews') {
    return <ReviewsPage />;
  }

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
