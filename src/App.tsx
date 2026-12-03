import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import AOS from 'aos';
import { ThemeProvider } from './context/ThemeContext';
import { Header } from './components/Header';
import { SocialRail } from './components/SocialRail';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { CasesPage, DesignProjectsPage } from './pages/CasesPage';
import { BlogPage, HowWeWorkPage, PricingPage } from './pages/PricingPage';
import { AiReadinessPage, EstimatePage } from './pages/InteractiveToolsPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    AOS.refresh();
  }, [pathname]);
  return null;
};

export function App() {
  useEffect(() => {
    AOS.init({
      duration: 750,
      easing: 'ease-out-cubic',
      once: true,
      offset: 40,
    });
  }, []);
  return (
    <ThemeProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <ScrollToTop />
        <CustomCursor />
        <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
          <Header />
          <SocialRail />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/services/:slug" element={<ServicesPage />} />
              <Route path="/design-projects" element={<DesignProjectsPage />} />
              <Route path="/cases" element={<CasesPage />} />
              <Route path="/cases/:slug" element={<CasesPage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/how-we-work" element={<HowWeWorkPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/estimate" element={<EstimatePage />} />
              <Route path="/ai-readiness" element={<AiReadinessPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
