import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import Footer from '../components/Footer/Footer';
import PageTransition from '../components/PageTransition/PageTransition';
import RevealText from '../components/RevealText/RevealText';
import RussiaMap from '../components/svg/RussiaMap';
import { categories, projects, type ProjectCategory } from '../data/projects';
import { EASE_CURTAIN, EASE_OUT, ScrollTrigger } from '../lib/gsap';
import './Projects.css';

export default function Projects() {
  // фильтр в адресе — им можно поделиться ссылкой
  const [params, setParams] = useSearchParams();
  const type = params.get('type');
  const filter: ProjectCategory | 'all' = categories.some((c) => c.id === type) ? (type as ProjectCategory) : 'all';
  const setFilter = (id: ProjectCategory | 'all') => setParams(id === 'all' ? {} : { type: id }, { replace: true });
  const [focus, setFocus] = useState<string | null>(null);
  const navigate = useNavigate();
  const list = filter === 'all' ? projects : projects.filter((p) => p.category === filter);
  const cities = list.map((p) => ({ key: p.city, label: p.short }));

  return (
    <PageTransition label="Проекты">
      <section className="tone-paper pr-head container">
        <RevealText as="h1" trigger="ready" delay={0.6} className="t-display" text="Проекты" />
        <p className="t-lead t-dim">Четыре межвузовских кампуса и два детских лагеря. У каждого — свой регион, срок и модель финансирования.</p>
      </section>

      <section className="tone-paper container pr-map">
        {/* key: при смене фильтра карта заново рисует маршруты */}
        <RussiaMap
          key={filter}
          cities={cities}
          focus={focus}
          onFocus={setFocus}
          onSelect={(city) => {
            const p = projects.find((x) => x.city === city);
            if (p) navigate(`/projects/${p.slug}`);
          }}
        />
      </section>

      <section className="tone-paper section container pr-list">
        <div className="pr-filter" role="tablist" aria-label="Тип объекта">
          {categories.map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={filter === c.id}
              className={`pr-filter__btn ${filter === c.id ? 'is-active' : ''}`}
              onClick={() => setFilter(c.id)}
            >
              {filter === c.id && <motion.span layoutId="filter-pill" className="pr-filter__pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              <span className="pr-filter__label">{c.label}</span>
            </button>
          ))}
        </div>

        <motion.div layout className="pr-grid">
          <AnimatePresence mode="popLayout" onExitComplete={() => ScrollTrigger.refresh()}>
            {list.map((p, i) => (
              <motion.article
                layout
                key={p.slug}
                className="pcard"
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.8, ease: EASE_OUT, delay: i * 0.06 }}
                onMouseEnter={() => setFocus(p.city)}
                onMouseLeave={() => setFocus(null)}
              >
                <Link to={`/projects/${p.slug}`} className="pcard__link">
                  <motion.div
                    className="pcard__media"
                    initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
                    whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                    viewport={{ once: true, margin: '-10% 0px' }}
                    transition={{ duration: 1.2, ease: EASE_CURTAIN, delay: (i % 2) * 0.1 }}
                  >
                    <img src={p.cover} alt={p.title} loading="lazy" />
                    <span className="pcard__tag t-small">{p.category === 'campus' ? 'Кампус' : 'Детский лагерь'}</span>
                  </motion.div>
                  <div className="pcard__info">
                    <h2 className="t-h3">{p.title}</h2>
                    <span className="t-small t-dim">{p.region}</span>
                  </div>
                  <dl className="pcard__facts t-small">
                    {p.facts.map((f) => (
                      <div key={f.label}>
                        <dt className="t-dim">{f.label}</dt>
                        <dd>
                          {f.value} {f.unit}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      <Footer />
    </PageTransition>
  );
}
