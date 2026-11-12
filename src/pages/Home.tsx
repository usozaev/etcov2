import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Footer from '../components/Footer/Footer';
import PageTransition from '../components/PageTransition/PageTransition';
import SectionRail from '../components/SectionRail/SectionRail';
import { useAppReady } from '../providers/AppReady';
import { scrollTo, useLenis } from '../providers/SmoothScroll';
import About from '../sections/About/About';
import Gallery from '../sections/Gallery/Gallery';
import Geography from '../sections/Geography/Geography';
import Hero from '../sections/Hero/Hero';
import Partners from '../sections/Partners/Partners';
import Services from '../sections/Services/Services';
import Stages from '../sections/Stages/Stages';
import TeamPreview from '../sections/TeamPreview/TeamPreview';
import Terms from '../sections/Terms/Terms';

export default function Home() {
  const { hash } = useLocation();
  const lenis = useLenis();
  const ready = useAppReady();

  // переход по якорю (/#contacts) — после того как страница встала на место
  useEffect(() => {
    if (!hash || !ready) return;
    const id = setTimeout(() => {
      const el = document.querySelector<HTMLElement>(hash);
      if (el) scrollTo(lenis, el);
    }, 900);
    return () => clearTimeout(id);
  }, [hash, ready, lenis]);

  return (
    <PageTransition label="Главная">
      <Hero />
      <About />
      <Geography />
      <Terms />
      <Services />
      <Stages />
      <Gallery />
      <TeamPreview />
      <Partners />
      <Footer />
      <SectionRail />
    </PageTransition>
  );
}
