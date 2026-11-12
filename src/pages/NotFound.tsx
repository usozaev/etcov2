import { Link } from 'react-router-dom';
import { ArrowIcon } from '../components/Icons';
import PageTransition from '../components/PageTransition/PageTransition';
import RevealText from '../components/RevealText/RevealText';

export default function NotFound() {
  return (
    <PageTransition label="404">
      <section
        className="container tone-paper"
        style={{ minHeight: '100svh', display: 'grid', alignContent: 'center', gap: 24, paddingTop: 'var(--header-h)' }}
      >
        <span className="t-small t-dim">Ошибка 404</span>
        <RevealText as="h1" trigger="ready" delay={0.6} className="t-display" text="Такой страницы нет" />
        <p className="t-dim">Возможно, ссылка устарела. Проекты и команда — в меню.</p>
        <Link to="/" className="btn" style={{ justifySelf: 'start' }}>
          На главную <ArrowIcon />
        </Link>
      </section>
    </PageTransition>
  );
}
