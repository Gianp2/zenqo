/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechMarquee from './components/TechMarquee';
import AboutUs from './components/AboutUs';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import SeoHead from './components/SeoHead';
import { scrollToSection, preloadLazySections } from './utils/scroll';

// Lazy-load below-the-fold sections to minimize initial JS payload & speed up FCP/LCP
const ProjectsSection = lazy(() => import('./components/ProjectsSection'));
const ShowcaseBanner = lazy(() => import('./components/ShowcaseBanner'));
const Services = lazy(() => import('./components/Services'));
const ProjectEstimator = lazy(() => import('./components/ProjectEstimator'));
const LaunchBanner = lazy(() => import('./components/LaunchBanner'));
const FaqSection = lazy(() => import('./components/FaqSection'));
const Footer = lazy(() => import('./components/Footer'));

export default function App() {
  useEffect(() => {
    const win = window as Window & { requestIdleCallback?: (cb: () => void) => number; cancelIdleCallback?: (id: number) => void };
    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(() => preloadLazySections());
      return () => win.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(() => preloadLazySections(), 900);
    return () => window.clearTimeout(timer);
  }, []);

  const handleOpenContact = () => {
    const url = `https://wa.me/5493471417071?text=${encodeURIComponent(
      'Hola ZENQO! Quiero consultar para iniciar un proyecto digital para mi negocio.'
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleExploreProjects = () => {
    scrollToSection('servicios');
  };

  const handleSelectService = (serviceTitle: string) => {
    const url = `https://wa.me/5493471417071?text=${encodeURIComponent(
      `Hola ZENQO! Quiero consultar por el servicio de ${serviceTitle} para mi negocio.`
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <MotionConfig reducedMotion="user">
      <SeoHead />
      <div className="min-h-screen bg-[#07090E] text-slate-300 selection:bg-blue-600 selection:text-white flex flex-col font-sans">
      <Navbar onOpenContact={handleOpenContact} />

      <main className="flex-1">
        <Hero
          onOpenContact={handleOpenContact}
          onExploreProjects={handleExploreProjects}
        />

        <TechMarquee />

        <AboutUs />

        <Suspense fallback={<section id="proyectos" className="min-h-[480px] bg-[#060911]" />}>
          <ProjectsSection />
        </Suspense>

        <Suspense fallback={<div className="min-h-[320px] bg-[#07090E]" />}>
          <ShowcaseBanner />
        </Suspense>

        <Suspense fallback={<section id="servicios" className="min-h-[420px] bg-[#0A0D15]" />}>
          <Services onSelectService={handleSelectService} />
        </Suspense>

        <Suspense fallback={<section id="cotizador" className="min-h-[520px] bg-[#090C12]" />}>
          <ProjectEstimator />
        </Suspense>

        <Suspense fallback={<div className="min-h-[320px] bg-black" />}>
          <LaunchBanner />
        </Suspense>

        <Suspense fallback={<section id="faq" className="min-h-[320px] bg-black" />}>
          <FaqSection />
        </Suspense>
      </main>

      <Suspense fallback={<div className="min-h-[180px] bg-black" />}>
        <Footer />
      </Suspense>

      <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
