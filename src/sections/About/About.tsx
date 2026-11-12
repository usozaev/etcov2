import { Link } from 'react-router-dom';
import { ArrowIcon } from '../../components/Icons';
import RevealText from '../../components/RevealText/RevealText';
import Lifecycle from '../../components/svg/Lifecycle';
import { about } from '../../data/site';
import Stats from '../Stats/Stats';
import './About.css';

export default function About() {
  return (
    <section className="section tone-paper about" data-section="О компании">
      <div className="container about__grid">
        <div className="about__text">
          <RevealText as="h2" className="t-h2" text={about.lead} />
          <p className="t-dim">{about.text}</p>
          <Link to="/team" className="btn about__cta">
            Команда <ArrowIcon />
          </Link>
        </div>
        <Lifecycle />
      </div>

      <Stats />
    </section>
  );
}
