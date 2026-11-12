import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RevealText from '../../components/RevealText/RevealText';
import RussiaMap from '../../components/svg/RussiaMap';
import { projects } from '../../data/projects';
import './Geography.css';

const cities = projects.map((p) => ({ key: p.city, label: p.short }));

/** Карта объектов: список и карта связаны наведением */
export default function Geography() {
  const [focus, setFocus] = useState<string | null>(null);
  const navigate = useNavigate();
  const open = (city: string) => {
    const p = projects.find((x) => x.city === city);
    if (p) navigate(`/projects/${p.slug}`);
  };

  return (
    <section className="section tone-dark geo" data-section="География">
      <div className="container section-head">
        <RevealText as="h2" className="t-h2" text="Где мы работаем" />
        <p>Шесть объектов от Архангельска до Хабаровского края. Маршруты на карте ведут из московского офиса.</p>
      </div>

      <div className="container geo__body">
        <ul className="geo__list">
          {projects.map((p) => (
            <li key={p.slug}>
              <button
                className={`geo__row ${focus === p.city ? 'is-focus' : ''}`}
                onMouseEnter={() => setFocus(p.city)}
                onMouseLeave={() => setFocus(null)}
                onFocus={() => setFocus(p.city)}
                onBlur={() => setFocus(null)}
                onClick={() => open(p.city)}
              >
                <span className="geo__name">{p.title}</span>
                <span className="geo__region t-small">{p.region}</span>
              </button>
            </li>
          ))}
        </ul>

        <RussiaMap cities={cities} focus={focus} onFocus={setFocus} onSelect={open} />
      </div>
    </section>
  );
}
