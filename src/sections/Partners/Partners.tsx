import Marquee from '../../components/Marquee/Marquee';
import { partners } from '../../data/site';
import './Partners.css';

export default function Partners() {
  return (
    <section className="tone-paper partners" aria-label="Партнёры" data-section="Партнёры">
      <p className="container t-small t-dim">С нами работают</p>
      <Marquee speed={2.4} className="partners__row">
        {partners.map((p) => (
          <span className="partners__item" key={p} translate="no">
            {p}
            <svg className="partners__sep" viewBox="0 0 10 10" aria-hidden>
              <rect x="1" y="1" width="8" height="8" transform="rotate(45 5 5)" />
            </svg>
          </span>
        ))}
      </Marquee>
    </section>
  );
}
