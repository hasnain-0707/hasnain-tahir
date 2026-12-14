import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle({ theme, onToggle }) {
  const nextTheme = theme === 'dark' ? 'light' : 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${nextTheme} mode`}
      aria-pressed={theme === 'dark'}
      className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#111a2d]/15 bg-white/55 text-[#111a2d] shadow-sm transition duration-300 hover:scale-105 hover:bg-white/90 active:scale-95 dark:border-white/20 dark:bg-white/[0.06] dark:text-[#f4f0e6] dark:hover:bg-white/[0.12] dark:active:bg-white/[0.18]"
    >
      {theme === 'dark' ? (
        <Sun aria-hidden="true" className="transition-transform duration-300 group-hover:rotate-45" size={20} strokeWidth={1.8} />
      ) : (
        <Moon aria-hidden="true" size={20} strokeWidth={1.8} />
      )}
      <span className="sr-only">Switch to {nextTheme} mode</span>
    </button>
  );
}
