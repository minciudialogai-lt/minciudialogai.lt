'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Plus } from '@phosphor-icons/react';

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

interface FaqAccordionProps {
  items: readonly FaqItem[];
  scrollLinked?: boolean;
}

const DESKTOP_STEP_QUERY =
  '(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)';

const HEADER_OFFSET = 72;

export function FaqAccordion({ items, scrollLinked = false }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [isDesktopStep, setIsDesktopStep] = useState(false);
  const reduce = useReducedMotion();
  const lockUntilRef = useRef(0);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!scrollLinked) return;

    const media = window.matchMedia(DESKTOP_STEP_QUERY);
    const updateMedia = () => setIsDesktopStep(media.matches);
    updateMedia();
    media.addEventListener('change', updateMedia);

    let rafId = 0;

    const syncFromScroll = () => {
      rafId = 0;
      if (!media.matches || Date.now() < lockUntilRef.current) return;

      const section = rootRef.current?.closest<HTMLElement>('section');
      if (!section) return;

      const stageHeight = window.innerHeight - HEADER_OFFSET;
      const scrollable = section.offsetHeight - stageHeight;
      if (scrollable <= 0) return;

      const rect = section.getBoundingClientRect();
      const scrolled = Math.min(scrollable, Math.max(0, HEADER_OFFSET - rect.top));
      const progress = scrolled / scrollable;
      const activeIndex = Math.round(progress * (items.length - 1));

      setOpenIndex((prev) => (prev === activeIndex ? prev : activeIndex));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncFromScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    syncFromScroll();

    return () => {
      media.removeEventListener('change', updateMedia);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [scrollLinked, items.length]);

  const handleToggle = (index: number) => {
    if (isDesktopStep && items.length > 1) {
      setOpenIndex(index);
      const section = rootRef.current?.closest<HTMLElement>('section');
      if (section) {
        const stageHeight = window.innerHeight - HEADER_OFFSET;
        const scrollable = Math.max(0, section.offsetHeight - stageHeight);
        const sectionTop = section.getBoundingClientRect().top + window.scrollY;
        const targetTop = sectionTop - HEADER_OFFSET + (index / (items.length - 1)) * scrollable;
        lockUntilRef.current = Date.now() + 600;
        window.scrollTo({ top: targetTop, behavior: 'smooth' });
      }
      return;
    }

    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const activeNumber = (openIndex ?? 0) + 1;

  return (
    <div ref={rootRef} className="space-y-3">
      {scrollLinked && isDesktopStep && (
        <div className="hidden lg:flex items-center justify-between pb-1 text-xs font-mono text-muted-light dark:text-muted-dark">
          <span>
            {String(activeNumber).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </span>
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {items.map((item, idx) => (
              <span
                key={item.question}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  openIndex === idx
                    ? 'w-6 bg-forest-900 dark:bg-forest-400'
                    : 'w-1.5 bg-border-light dark:bg-border-dark'
                }`}
              />
            ))}
          </div>
        </div>
      )}

      <div className="space-y-2.5">
        {items.map((item, index) => {
          const isOpen = openIndex === index;
          const panelId = `faq-panel-${index}`;
          const triggerId = `faq-trigger-${index}`;

          return (
            <div
              key={item.question}
              className={`rounded-2xl border bg-surface-light dark:bg-surface-dark transition-all duration-300 ${
                isOpen
                  ? 'border-forest-900/45 dark:border-forest-400/50 shadow-soft'
                  : 'border-border-light dark:border-border-dark'
              } ${
                isDesktopStep && !isOpen ? 'opacity-65 hover:opacity-100' : 'opacity-100'
              }`}
            >
              <h3 className="m-0">
                <button
                  id={triggerId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => handleToggle(index)}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span
                    className={`text-base sm:text-lg font-medium transition-colors ${
                      isOpen
                        ? 'text-forest-900 dark:text-forest-400'
                        : 'text-ink-light dark:text-ink-dark group-hover:text-forest-900 dark:group-hover:text-forest-400'
                    }`}
                  >
                    {item.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`shrink-0 inline-flex h-8 w-8 items-center justify-center rounded-full border border-border-light dark:border-border-dark text-ink-light dark:text-ink-dark transition-transform duration-200 ${
                      isOpen
                        ? 'rotate-45 bg-forest-900 text-canvas-light border-forest-900 dark:bg-forest-500 dark:text-forest-950 dark:border-forest-500'
                        : ''
                    }`}
                  >
                    <Plus size={16} weight="bold" />
                  </span>
                </button>
              </h3>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    initial={reduce ? { opacity: 1 } : { opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 pt-0 text-sm sm:text-base text-muted-light dark:text-muted-dark leading-relaxed max-w-[65ch]">
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
