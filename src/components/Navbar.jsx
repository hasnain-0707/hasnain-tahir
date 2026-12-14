import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import logo from '../assets/Gemini_Generated_Image_f5qcq1f5qcq1f5qc.png';
import ThemeToggle from './ThemeToggle.jsx';

const navigationItems = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Projects', id: 'projects' },
  { label: 'Education', id: 'education' },
];

export default function Navbar({ theme, onThemeToggle }) {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const menuContainerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const sections = navigationItems
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -65% 0px' },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return undefined;
    }

    function handleEscape(event) {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    function handlePointerDown(event) {
      if (!menuContainerRef.current?.contains(event.target)) {
        setMobileMenuOpen(false);
      }
    }

    window.addEventListener('keydown', handleEscape);
    window.addEventListener('pointerdown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleEscape);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [mobileMenuOpen]);

  function navigateToSection(event, id) {
    const section = document.getElementById(id);
    if (!section) {
      return;
    }

    event.preventDefault();
    setMobileMenuOpen(false);
    if (window.location.hash !== `#${id}`) {
      window.history.pushState(null, '', `#${id}`);
    }
    window.setTimeout(() => {
      section.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
      menuButtonRef.current?.focus({ preventScroll: true });
    }, 0);
  }

  function renderNavigationLinks() {
    return navigationItems.map(({ label, id }) => {
      const isActive = activeSection === id;

      return (
        <li key={id}>
          <a
            href={`#${id}`}
            aria-current={isActive ? 'location' : undefined}
            onClick={(event) => navigateToSection(event, id)}
            className={`flex min-h-11 w-full items-center rounded-lg px-4 text-sm font-medium transition-colors duration-200 hover:bg-[#111a2d]/[0.06] active:bg-[#111a2d]/[0.12] dark:hover:bg-white/[0.08] dark:active:bg-white/[0.14] ${
              isActive
                ? 'bg-[#315f43]/[0.10] text-[#244b33] dark:bg-[#85a98b]/[0.16] dark:text-[#c0dfc2]'
                : 'text-[#111a2d]/85 dark:text-[#f4f0e6]/85'
            }`}
          >
            {label}
          </a>
        </li>
      );
    });
  }

  return (
    <header className="sticky top-0 z-50 px-3 sm:px-5">
      <div ref={menuContainerRef} className="relative mx-auto w-full max-w-[76rem]">
        <div className="rounded-2xl border border-white/75 bg-white/95 shadow-[0_2px_8px_rgba(17,26,45,0.08)] transition-colors duration-300 dark:border-white/15 dark:bg-[#111722]/95 dark:shadow-[0_2px_10px_rgba(0,0,0,0.22)]">
          <nav
            aria-label="Main navigation"
            className="flex h-16 items-center justify-between gap-2 px-2 sm:px-3"
          >
            <a
              href="#home"
              aria-label="Go to the top of the portfolio"
              onClick={() => setActiveSection('home')}
              className="inline-flex h-[3.875rem] w-[3.875rem] shrink-0 items-center justify-center rounded-xl transition-transform duration-200 hover:scale-105 active:scale-95"
            >
              <img
                src={logo.src}
                alt="HT monogram logo"
                width="256"
                height="256"
                className="h-full w-full scale-125 object-contain"
              />
            </a>

            <div className="flex shrink-0 items-center gap-1.5">
              <ThemeToggle theme={theme} onToggle={onThemeToggle} />
              <button
                ref={menuButtonRef}
                type="button"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="portfolio-navigation-menu"
                onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#111a2d]/15 bg-white/50 text-[#111a2d] transition-colors hover:bg-white/90 active:bg-white dark:border-white/20 dark:bg-white/[0.06] dark:text-[#f4f0e6] dark:hover:bg-white/[0.12] dark:active:bg-white/[0.18]"
              >
                {mobileMenuOpen ? (
                  <X aria-hidden="true" size={20} />
                ) : (
                  <Menu aria-hidden="true" size={20} />
                )}
              </button>
            </div>
          </nav>
        </div>

        <div
          id="portfolio-navigation-menu"
          aria-hidden={!mobileMenuOpen}
          inert={!mobileMenuOpen}
        >
          <AnimatePresence initial={false}>
            {mobileMenuOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0, y: -4 }}
                animate={{ height: 'auto', opacity: 1, y: 0 }}
                exit={{ height: 0, opacity: 0, y: -4 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.18,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute right-0 top-full z-50 mt-2 w-56 overflow-hidden rounded-xl border border-[#111a2d]/10 bg-white shadow-[0_8px_24px_rgba(17,26,45,0.12)] dark:border-white/10 dark:bg-[#111722] dark:shadow-[0_8px_24px_rgba(0,0,0,0.3)]"
              >
                <nav aria-label="Portfolio sections" className="p-2">
                  <ul className="grid gap-1">{renderNavigationLinks()}</ul>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
