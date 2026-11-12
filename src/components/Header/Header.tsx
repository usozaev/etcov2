import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { nav } from '../../data/site';
import { useAppReady } from '../../providers/AppReady';
import { useLenis } from '../../providers/SmoothScroll';
import Magnetic from '../Magnetic/Magnetic';
import { Logo } from '../svg/Logo';
import Menu from './Menu';
import './Header.css';

/** Тон секции под шапкой: tone-dark или data-tone="dark" — светлый текст */
function readTone(): 'dark' | 'light' {
  const els = document.elementsFromPoint(window.innerWidth / 2, 38);
  const el = els.find((e) => !e.closest('.header, .menu, .curtain, .preloader'));
  const host = el?.closest<HTMLElement>('[data-tone], .tone-dark, .tone-paper, .tone-concrete');
  if (!host) return 'light';
  return host.dataset.tone === 'dark' || (!host.dataset.tone && host.classList.contains('tone-dark')) ? 'dark' : 'light';
}

export default function Header() {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [tone, setTone] = useState<'dark' | 'light'>('light');
  const location = useLocation();
  const lenis = useLenis();
  const ready = useAppReady();

  // прячем шапку при скролле вниз, показываем при скролле вверх; следим за тоном
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const check = () => {
      frame = 0;
      setTone(readTone());
    };
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > last && y > 240);
      last = y;
      if (!frame) frame = requestAnimationFrame(check);
    };
    // тон меняется и без скролла: героический экран переключается с чертежа на фото
    const id = window.setInterval(check, 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      clearInterval(id);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => setOpen(false), [location.pathname, location.hash]);

  useEffect(() => {
    if (!lenis) return;
    if (open) lenis.stop();
    else if (ready) lenis.start();
  }, [open, lenis, ready]);

  return (
    <>
      <header
        className={`header ${hidden && !open ? 'is-hidden' : ''} ${ready ? 'is-ready' : ''} ${open ? 'is-open' : `is-${tone}`}`}
      >
        <Link to="/" className="header__logo" aria-label="Эталонные концессии, на главную">
          <Logo />
        </Link>

        <nav className="header__nav" aria-label="Основная навигация">
          {nav.slice(1).map((item) => {
            const label = (
              <span className="roll">
                <span data-text={item.label}>{item.label}</span>
              </span>
            );
            // якорные ссылки (/#contacts) не подсвечиваем как активный раздел
            return item.to.includes('#') ? (
              <Link key={item.to} to={item.to} className="header__link">
                {label}
              </Link>
            ) : (
              <NavLink key={item.to} to={item.to} className="header__link">
                {label}
              </NavLink>
            );
          })}
        </nav>

        <Magnetic>
          <button
            className={`header__burger ${open ? 'is-open' : ''}`}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
          >
            <span />
            <span />
          </button>
        </Magnetic>
      </header>

      <Menu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
