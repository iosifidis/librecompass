import { ExternalLink, Moon, Search, Sun } from 'lucide-react';
import { EXTERNAL_LINKS } from '../constants';
import type { Theme } from '../types';

interface HeaderProps {
  logoSrc: string;
  theme: Theme;
  onToggleTheme: () => void;
  onBackToStart: () => void;
}

export function Header({ logoSrc, theme, onToggleTheme, onBackToStart }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200/80 dark:border-gray-800/80 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onBackToStart();
            }}
            className="flex items-center gap-3 group transition-opacity hover:opacity-90"
          >
            <img
              src={logoSrc}
              alt="LibreHub Logo"
              className="h-10 w-auto object-contain transition-transform group-hover:scale-105"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-none">
                  Libre<span className="text-green-600 dark:text-green-500">Compass</span>
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full bg-green-500/10 text-green-700 dark:text-green-400 border border-green-500/25">
                  Guide
                </span>
              </div>
              <span className="text-[11px] text-gray-500 dark:text-gray-400 font-medium">
                Οδηγός Ανοικτού Λογισμικού
              </span>
            </div>
          </a>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={EXTERNAL_LINKS.librehubSearch}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-green-600 hover:bg-green-700 active:bg-green-800 rounded-lg transition-all shadow-sm hover:shadow-green-900/30 group"
              title="Αναζητήστε συγκεκριμένο ανοικτό λογισμικό στο LibreHub"
            >
              <Search className="w-3.5 h-3.5 transition-transform group-hover:scale-110" />
              <span className="hidden sm:inline">Μηχανή Αναζήτησης</span>
              <span>LibreHub</span>
              <ExternalLink className="w-3 h-3 opacity-60 ml-0.5" />
            </a>

            <a
              href={EXTERNAL_LINKS.librehubGr}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors"
            >
              librehub.gr
            </a>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Εναλλαγή θέματος"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 cursor-pointer border border-gray-200 dark:border-gray-800"
              title={theme === 'dark' ? 'Αλλαγή σε φωτεινό θέμα' : 'Αλλαγή σε σκοτεινό θέμα'}
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-amber-400 transition-transform hover:rotate-45" />
              ) : (
                <Moon className="h-4 w-4 text-gray-700 transition-transform hover:-rotate-12" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
