'use client';

import { useEffect, useRef, useState } from 'react';
import About from './components/About.jsx';
import Education from './components/Education.jsx';
import Hero from './components/Hero.jsx';
import Navbar from './components/Navbar.jsx';
import Projects from './components/Projects.jsx';
import ScrollAnimations from './components/ScrollAnimations.jsx';

export default function App() {
  const [theme, setTheme] = useState('light');
  const mainRef = useRef(null);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('portfolio-theme');
    const initialTheme =
      savedTheme === 'light' || savedTheme === 'dark'
        ? savedTheme
        : window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light';

    setTheme(initialTheme);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#f4f0e6] text-[#111a2d] transition-colors duration-500 dark:bg-[#111722] dark:text-[#f4f0e6]">
      <Navbar
        theme={theme}
        onThemeToggle={() =>
          setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))
        }
      />
      <main ref={mainRef} className="pt-5 sm:pt-7">
        <Hero />
        <About />
        <Projects />
        <Education />
        <ScrollAnimations scopeRef={mainRef} />
      </main>
      <footer className="border-t border-[#111a2d]/15 px-6 py-6 text-center text-sm text-[#111a2d]/70 transition-colors duration-500 dark:border-[#f4f0e6]/15 dark:text-[#f4f0e6]/70">
        Built with React.
      </footer>
    </div>
  );
}
