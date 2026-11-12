import { Fragment, useRef, type ElementType } from 'react';
import { gsap, prefersReducedMotion, SplitText, useGSAP } from '../../lib/gsap';
import { useAppReady } from '../../providers/AppReady';

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  /** Раскрывать построчно или по словам */
  by?: 'line' | 'word';
  /** scroll — при появлении во вьюпорте, ready — после прелоадера/перехода */
  trigger?: 'scroll' | 'ready';
  delay?: number;
  stagger?: number;
  start?: string;
};

/**
 * Строки выезжают из-под маски (SplitText, mask: 'lines').
 * autoSplit пересобирает строки при смене ширины и после загрузки шрифта.
 * Перенос строки в тексте — «\n».
 */
export default function RevealText({
  text,
  as: Tag = 'div',
  className,
  by = 'line',
  trigger = 'scroll',
  delay = 0,
  stagger,
  start = 'top 88%',
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const ready = useAppReady();
  const go = trigger === 'scroll' || ready;

  useGSAP(
    () => {
      const el = ref.current!;
      if (!go) {
        gsap.set(el, { autoAlpha: 0 });
        return;
      }
      gsap.set(el, { autoAlpha: 1 });
      if (prefersReducedMotion()) return;
      SplitText.create(el, {
        type: by === 'word' ? 'words,lines' : 'lines',
        mask: 'lines',
        autoSplit: true,
        onSplit(self) {
          return gsap.from(by === 'word' ? self.words : self.lines, {
            yPercent: 110,
            duration: 1.1,
            ease: 'expo.out',
            stagger: stagger ?? (by === 'word' ? 0.035 : 0.1),
            delay,
            scrollTrigger: trigger === 'scroll' ? { trigger: el, start } : undefined,
          });
        },
      });
    },
    { scope: ref, dependencies: [go], revertOnUpdate: true },
  );

  return (
    <Tag ref={ref} className={className}>
      {text.split('\n').map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {line}
        </Fragment>
      ))}
    </Tag>
  );
}
