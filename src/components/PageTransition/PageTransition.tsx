import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { EASE_CURTAIN } from '../../lib/gsap';
import './PageTransition.css';

const DURATION = 0.75;

/**
 * Переход между страницами: тёмная панель поднимается снизу,
 * по ней прорисовывается линия «чертежа», затем панель уезжает вверх
 * и показывает название новой страницы.
 */
export default function PageTransition({ children, label }: { children: ReactNode; label: string }) {
  return (
    <>
      {/* без initial: transform на предке сломал бы pin у ScrollTrigger */}
      <motion.main id="content" tabIndex={-1} className="page" exit={{ y: -80, opacity: 0.6, transition: { duration: DURATION, ease: EASE_CURTAIN } }}>
        {children}
      </motion.main>

      <motion.div
        className="curtain curtain--enter"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1 }}
        transition={{ duration: DURATION, ease: EASE_CURTAIN }}
      >
        <svg className="curtain__line" viewBox="0 0 100 2" preserveAspectRatio="none" aria-hidden>
          <motion.path
            d="M0 1H100"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 0 }}
            exit={{ pathLength: 1, transition: { duration: DURATION, ease: EASE_CURTAIN, delay: 0.2 } }}
          />
        </svg>
      </motion.div>

      <motion.div
        className="curtain curtain--leave"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0, transition: { duration: DURATION, ease: EASE_CURTAIN, delay: 0.35 } }}
        exit={{ scaleY: 0 }}
      >
        <motion.span
          className="curtain__label"
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 0, y: -24, transition: { duration: 0.45, ease: EASE_CURTAIN, delay: 0.2 } }}
        >
          {label}
        </motion.span>
      </motion.div>
    </>
  );
}
