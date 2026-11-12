import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { contacts, nav } from '../../data/site';
import { gsap, useGSAP } from '../../lib/gsap';
import { scrollTo, useLenis } from '../../providers/SmoothScroll';
import { ArrowIcon } from '../Icons';
import RevealText from '../RevealText/RevealText';
import CampusDrawing from '../svg/CampusDrawing';
import './Footer.css';

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const lenis = useLenis();

  useGSAP(
    () => {
      // силуэт прорисовывается в такт прокрутке до конца страницы
      gsap.fromTo(
        '.footer__drawing .draw',
        { drawSVG: '0%' },
        {
          drawSVG: '100%',
          ease: 'none',
          stagger: 0.004,
          scrollTrigger: { trigger: '.footer__drawing', start: 'top bottom', end: 'bottom bottom', scrub: 0.8 },
        },
      );
      gsap.from('.footer__col', {
        y: 30,
        opacity: 0,
        stagger: 0.08,
        duration: 1,
        scrollTrigger: { trigger: '.footer__grid', start: 'top 90%' },
      });
    },
    { scope: ref },
  );

  return (
    <footer ref={ref} className="footer tone-dark" id="contacts">
      <div className="container footer__top">
        <RevealText as="h2" className="t-h2" text="Обсудим проект" />
        <p className="t-dim footer__note">Напишите нам — ответим и договоримся о встрече.</p>
        <a className="btn footer__cta" href={`mailto:${contacts.email}`}>
          Написать <ArrowIcon />
        </a>
      </div>

      <div className="container footer__grid">
        <div className="footer__col">
          <span className="t-small t-dim">Почта</span>
          <a href={`mailto:${contacts.email}`} className="footer__big ulink">
            {contacts.email}
          </a>
        </div>
        <div className="footer__col">
          <span className="t-small t-dim">Телефон</span>
          <a href={contacts.phoneHref} className="footer__big ulink">
            {contacts.phone}
          </a>
        </div>
        <div className="footer__col">
          <span className="t-small t-dim">Офис</span>
          <p>{contacts.address}</p>
        </div>
        <nav className="footer__col" aria-label="Разделы">
          <span className="t-small t-dim">Разделы</span>
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="ulink footer__navlink">
              {n.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="footer__drawing container" aria-hidden>
        <CampusDrawing />
      </div>

      <div className="footer__bottom container t-small">
        <span>© {new Date().getFullYear()} ООО «Эталонные концессии»</span>
        <span>Входит в АФК «Система»</span>
        <button onClick={() => scrollTo(lenis, 0)} className="ulink">
          Наверх
        </button>
      </div>
    </footer>
  );
}
