'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, List, Moon, Sun, X } from '@phosphor-icons/react';
import { SITE } from '../data/site';

interface NavbarProps {
  currentPath: string;
  logoSrc: string;
  logoWhiteSrc: string;
}

const NAV_LINKS = [
  { href: '/', label: 'Konsultacijos' },
  { href: '/apie-mane', label: 'Apie mane' },
  { href: '/#duk', label: 'DUK' },
];

export function Navbar({ currentPath, logoSrc, logoWhiteSrc }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle('dark', nextDark);
    localStorage.setItem('md-theme-choice', nextDark ? 'dark' : 'light');
  };

  const normalizedPath = currentPath.replace(/\/$/, '') || '/';

  return (
    <header className="sticky top-0 z-40 nav-glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
        <a
          href="/"
          className="inline-flex items-center gap-2.5 shrink-0 text-ink-light dark:text-ink-dark font-semibold tracking-tight text-base whitespace-nowrap"
        >
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl overflow-hidden shrink-0">
            <img
              src={isDark ? logoWhiteSrc : logoSrc}
              alt="Minčių dialogai logotipas"
              width={40}
              height={40}
              loading="eager"
              decoding="async"
              className="h-full w-full object-contain"
            />
          </span>
          <span>{SITE.brand}</span>
        </a>

        <nav aria-label="Pagrindinė navigacija" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === '/'
                ? normalizedPath === '/'
                : link.href.startsWith('/#')
                  ? false
                  : normalizedPath === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={`text-sm font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'text-forest-900 dark:text-forest-400'
                    : 'text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Perjungti į šviesų režimą' : 'Perjungti į tamsų režimą'}
            className="btn-tactile inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-ink-light dark:text-ink-dark hover:border-forest-900/40 dark:hover:border-forest-400/50 cursor-pointer"
          >
            {mounted ? (
              isDark ? (
                <Sun size={18} weight="regular" aria-hidden="true" />
              ) : (
                <Moon size={18} weight="regular" aria-hidden="true" />
              )
            ) : (
              <Moon size={18} weight="regular" aria-hidden="true" />
            )}
          </button>

          <a
            href="/registracija"
            className="btn-tactile hidden sm:inline-flex items-center gap-2 rounded-full bg-forest-900 hover:bg-forest-800 dark:bg-forest-500 dark:hover:bg-forest-400 text-canvas-light dark:text-forest-950 px-5 py-2.5 text-sm font-medium whitespace-nowrap"
          >
            <span>{SITE.primaryCtaLabel}</span>
            <ArrowRight size={15} weight="bold" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Uždaryti meniu' : 'Atidaryti meniu'}
            className="btn-tactile inline-flex md:hidden h-10 w-10 items-center justify-center rounded-full border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-ink-light dark:text-ink-dark cursor-pointer"
          >
            {menuOpen ? (
              <X size={20} weight="regular" aria-hidden="true" />
            ) : (
              <List size={20} weight="regular" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-t border-border-light dark:border-border-dark bg-canvas-light dark:bg-canvas-dark px-4 py-5 space-y-4"
          >
            <nav aria-label="Mobilioji navigacija" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-base font-medium text-ink-light dark:text-ink-dark hover:bg-tinted-light dark:hover:bg-tinted-dark transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <a
              href="/registracija"
              onClick={() => setMenuOpen(false)}
              className="btn-tactile flex w-full items-center justify-center gap-2 rounded-full bg-forest-900 hover:bg-forest-800 dark:bg-forest-500 dark:hover:bg-forest-400 text-canvas-light dark:text-forest-950 px-5 py-3 text-sm font-medium whitespace-nowrap"
            >
              <span>{SITE.primaryCtaLabel}</span>
              <ArrowRight size={15} weight="bold" aria-hidden="true" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
