import { motion } from 'framer-motion';
import { useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import Footer from '../components/Footer/Footer';
import { ArrowIcon } from '../components/Icons';
import PageTransition from '../components/PageTransition/PageTransition';
import RevealImage from '../components/RevealImage/RevealImage';
import RevealText from '../components/RevealText/RevealText';
import LineIcon, { type IconName } from '../components/svg/LineIcon';
import RussiaMap from '../components/svg/RussiaMap';
import { getProject, projects } from '../data/projects';
import { EASE_OUT, gsap, useGSAP } from '../lib/gsap';
import NotFound from './NotFound';
import './ProjectDetail.css';

// факты у всех проектов идут в одном порядке: площадь, вместимость, инвестиции, срок
const FACT_ICONS: IconName[] = ['area', 'people', 'money', 'time'];

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);
  const ref = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  // лента листается пальцем, тачпадом, стрелками клавиатуры и кнопками
  const step = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: 'smooth' });
  };

  useGSAP(
    () => {
      if (!project) return;
      const hero = { trigger: '.pd-hero', start: 'top top', end: 'bottom top', scrub: true };
      // обложка: при скролле окно сжимается в карточку
      gsap.to('.pd-hero__media', { clipPath: 'inset(6% 4% 10% 4% round 6px)', ease: 'none', scrollTrigger: hero });
      gsap.to('.pd-hero__img', { scale: 1.2, yPercent: 8, ease: 'none', scrollTrigger: hero });
      gsap.fromTo('.pd-hero__media img', { scale: 1.3 }, { scale: 1, duration: 2.2, ease: 'expo.out', delay: 0.5 });

      const facts = { trigger: '.pd-facts', start: 'top 85%' };
      gsap.fromTo('.pd-fact .draw', { drawSVG: '0%' }, { drawSVG: '100%', duration: 1.1, stagger: 0.05, ease: 'power2.inOut', scrollTrigger: facts });
      gsap.from('.pd-fact__text > *', { y: 24, opacity: 0, duration: 0.9, stagger: 0.05, ease: 'expo.out', scrollTrigger: facts });
      gsap.fromTo('.pd-fact', { '--l': 0 }, { '--l': 1, duration: 1.2, stagger: 0.1, ease: 'expo.inOut', scrollTrigger: facts });
    },
    { scope: ref, dependencies: [slug] },
  );

  if (!project) return <NotFound />;

  const idx = projects.indexOf(project);
  const next = projects[(idx + 1) % projects.length];
  const [feature, ...rest] = project.gallery;

  return (
    <PageTransition label={project.short}>
      <div ref={ref}>
        <section className="pd-hero" data-tone="dark">
          <div className="pd-hero__media">
            <div className="pd-hero__img">
              <img src={project.cover} alt={project.title} />
            </div>
          </div>
          <div className="pd-hero__content container">
            <Link to="/projects" className="pd-back t-small ulink">
              Все проекты
            </Link>
            <RevealText as="h1" trigger="ready" delay={0.8} className="t-display" text={project.title} />
            <span className="t-small pd-hero__region">{project.region}</span>
          </div>
        </section>

        <section className="section tone-paper container pd-intro">
          <RevealText as="p" className="t-h2 pd-lead" text={project.lead} by="word" stagger={0.012} />

          <div className="pd-facts">
            {project.facts.map((f, i) => (
              <div className="pd-fact" key={f.label}>
                <LineIcon name={FACT_ICONS[i]} size={40} />
                <div className="pd-fact__text">
                  <span className="pd-fact__value">
                    {f.value} <small>{f.unit}</small>
                  </span>
                  <span className="t-small t-dim">{f.label}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="tone-paper container pd-place">
          <div className="pd-place__text">
            <h2 className="t-h3">{project.region}</h2>
            <p className="t-dim t-small">Маршрут от московского офиса компании до объекта.</p>
          </div>
          <RussiaMap cities={[{ key: project.city, label: project.short }]} focus={project.city} />
        </section>

        <section className="tone-paper container pd-feature">
          <RevealImage src={feature} className="pd-feature__img" parallax={10} />
        </section>

        {rest.length > 0 && (
          <section className="section tone-paper pd-gallery">
            <div className="container pd-gallery__head">
              <h2 className="t-h3">Галерея</h2>
              <div className="pd-gallery__nav">
                <button onClick={() => step(-1)} aria-label="Предыдущие фото">
                  <span className="pd-gallery__back">
                    <ArrowIcon />
                  </span>
                </button>
                <button onClick={() => step(1)} aria-label="Следующие фото">
                  <ArrowIcon />
                </button>
              </div>
            </div>
            <div ref={scrollerRef} className="pd-gallery__viewport" tabIndex={0} aria-label="Фотографии проекта, листайте стрелками">
              <div className="pd-gallery__track">
                {rest.map((src, i) => (
                  <motion.div
                    className="pd-gallery__item"
                    key={src}
                    initial={{ opacity: 0, x: 100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: EASE_OUT, delay: i * 0.08 }}
                  >
                    <img src={src} alt="" loading="lazy" />
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        <Link to={`/projects/${next.slug}`} className="pd-next tone-dark">
          <img src={next.cover} alt="" className="pd-next__img" />
          <div className="pd-next__content container">
            <span className="t-small t-dim">Следующий проект</span>
            <span className="t-h2">{next.title}</span>
            <ArrowIcon size={36} />
          </div>
        </Link>
      </div>
      <Footer />
    </PageTransition>
  );
}
