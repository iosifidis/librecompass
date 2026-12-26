import { Search } from 'lucide-react';
import { EXTERNAL_LINKS } from '../constants';

interface FooterProps {
  logoSrc: string;
}

export function Footer({ logoSrc }: FooterProps) {
  return (
    <footer className="p-6 border-t border-gray-200 dark:border-gray-900 text-center text-gray-500 dark:text-gray-400 text-xs bg-white/80 dark:bg-gray-950/80 transition-colors">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <img src={logoSrc} alt="LibreCompass" className="h-5 w-auto opacity-70" />
          <span className="font-bold text-gray-800 dark:text-gray-300">LibreCompass</span>
          <span>•</span>
          <span>
            Μέρος του οικοσυστήματος{' '}
            <a
              href={EXTERNAL_LINKS.librehubSearch}
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-600 dark:text-green-400 hover:underline"
            >
              LibreHub
            </a>
          </span>
        </div>

        <div className="flex items-center gap-5 text-xs text-gray-500 dark:text-gray-400">
          <a
            href={EXTERNAL_LINKS.librehubSearch}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-600 dark:hover:text-green-400 transition-colors flex items-center gap-1"
          >
            <Search className="w-3.5 h-3.5" /> LibreHub Search
          </a>
          <a
            href={EXTERNAL_LINKS.librehubGr}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-600 dark:hover:text-green-400 transition-colors"
          >
            librehub.gr
          </a>
        </div>
      </div>
    </footer>
  );
}
