import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  ExternalLink,
  RotateCcw,
  Search,
  XCircle,
} from 'lucide-react';

import logo from './librehub_logo.png';
import rawCategories from './data.json';
import dataDaily from './data_daily.json';
import dataBusiness from './data_business.json';
import dataEdu from './data_edu.json';
import dataGov from './data_gov.json';

import { EXTERNAL_LINKS } from './constants';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { StepIndicator } from './components/StepIndicator';
import { TopicCard } from './components/TopicCard';
import type { CategoryEntry, NavigationFrame, Theme, Topic } from './types';
import {
  getCurrentStep,
  getNextNavigation,
  isSafeHttpUrl,
  isTopic,
  resolveCurrentItem,
} from './utils/navigation';
import { applyTheme, getInitialTheme } from './utils/theme';

const categories: CategoryEntry[] = rawCategories;

const DATA_MAP: Record<string, Topic[]> = {
  'data_daily.json': dataDaily,
  'data_business.json': dataBusiness,
  'data_edu.json': dataEdu,
  'data_gov.json': dataGov,
};

export default function App() {
  const [activeData, setActiveData] = useState<Topic[] | null>(null);
  const [topLevelIndex, setTopLevelIndex] = useState(0);
  const [subPath, setSubPath] = useState<number[]>([]);
  const [history, setHistory] = useState<NavigationFrame[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const resetNavigation = (nextData: Topic[] | null) => {
    setActiveData(nextData);
    setTopLevelIndex(0);
    setSubPath([]);
    setHistory([]);
    setErrorMessage(null);
  };

  const loadCategory = (fileName: string) => {
    const data = Object.hasOwn(DATA_MAP, fileName) ? DATA_MAP[fileName] : undefined;
    if (data && data.length > 0) {
      resetNavigation(data);
    } else {
      setErrorMessage('Δεν ήταν δυνατή η φόρτωση της επιλεγμένης κατηγορίας.');
    }
  };

  const currentItem = resolveCurrentItem(activeData, categories, topLevelIndex, subPath);
  const currentStep = getCurrentStep(activeData, currentItem);
  const currentTopic = isTopic(currentItem) ? currentItem : null;
  const hasSubcategories = Boolean(currentTopic?.subcategories && currentTopic.subcategories.length > 0);
  const hasExternalUrl = Boolean(activeData && !hasSubcategories && currentTopic?.url);

  const handleNext = () => {
    setErrorMessage(null);
    const next = getNextNavigation(activeData, categories.length, topLevelIndex, subPath);
    setTopLevelIndex(next.topLevelIndex);
    setSubPath(next.subPath);
  };

  const handleYes = () => {
    setErrorMessage(null);
    if (!activeData) {
      const selectedCategory = categories[topLevelIndex];
      if (selectedCategory) {
        loadCategory(selectedCategory.file);
      }
      return;
    }

    if (hasSubcategories) {
      setHistory((prev) => [...prev, { topIndex: topLevelIndex, subPath: [...subPath] }]);
      setSubPath((prev) => [...prev, 0]);
      return;
    }

    if (currentTopic?.url) {
      if (isSafeHttpUrl(currentTopic.url)) {
        window.open(currentTopic.url, '_blank', 'noopener,noreferrer');
      } else {
        setErrorMessage('Ο σύνδεσμος προορισμού δεν είναι έγκυρος.');
      }
    }
  };

  const handleBack = () => {
    setErrorMessage(null);
    if (history.length > 0) {
      const lastEntry = history[history.length - 1];
      setTopLevelIndex(lastEntry.topIndex);
      setSubPath(lastEntry.subPath);
      setHistory((prev) => prev.slice(0, -1));
    } else {
      resetNavigation(null);
    }
  };

  const handleBackToStart = () => {
    resetNavigation(null);
  };

  const primaryButtonLabel = !activeData
    ? 'Ενδιαφέρομαι'
    : hasSubcategories
      ? 'Πες μου περισσότερα'
      : 'Επίσκεψη στην ιστοσελίδα';

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#030712] text-gray-900 dark:text-gray-100 flex flex-col font-sans selection:bg-green-600 selection:text-white transition-colors duration-200">
      <Header
        logoSrc={logo}
        theme={theme}
        onToggleTheme={toggleTheme}
        onBackToStart={handleBackToStart}
      />

      <main className="flex-1 flex flex-col items-center justify-center p-4 sm:p-6 text-center my-auto">
        <div className="max-w-3xl w-full space-y-6 sm:space-y-8 my-6">
          <header className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-green-50 dark:bg-green-950/70 border border-green-200 dark:border-green-500/30 text-green-700 dark:text-green-400 text-xs font-semibold shadow-inner">
              <Compass className="w-3.5 h-3.5 text-green-600 dark:text-green-400" />
              <span>LibreCompass • Ανακάλυψε τον κόσμο του Ανοιχτού Λογισμικού</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight">
              Βρες το κατάλληλο εργαλείο <span className="text-green-600 dark:text-green-500">σε 3 βήματα</span>
            </h1>

            <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base max-w-xl mx-auto">
              {activeData
                ? 'Περιηγηθείτε στις προτάσεις μας ή συνεχίστε την εξερεύνηση για να βρείτε την ιδανική λύση.'
                : 'Επιλέξτε τον τομέα που σας ενδιαφέρει για να ξεκινήσετε την καθοδηγούμενη ανακάλυψη.'}
            </p>

            <div className="pt-1">
              <a
                href={EXTERNAL_LINKS.librehubSearch}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-950/30 hover:bg-green-100 dark:hover:bg-green-950/60 border border-green-200 dark:border-green-800/40 px-3 py-1.5 rounded-lg transition-colors"
              >
                <Search className="w-3 h-3" />
                <span>Ψάχνετε συγκεκριμένο πρόγραμμα με αναζήτηση; Μεταβείτε στο LibreHub</span>
                <ArrowRight className="w-3 h-3 ml-0.5 opacity-70" />
              </a>
            </div>

            <StepIndicator currentStep={currentStep} />
          </header>

          {errorMessage && (
            <div
              role="alert"
              className="rounded-xl border border-red-300 dark:border-red-500/40 bg-red-50 dark:bg-red-950/40 px-4 py-3 text-sm text-red-700 dark:text-red-300"
            >
              {errorMessage}
            </div>
          )}

          {currentItem && <TopicCard item={currentItem} isActive={Boolean(activeData)} />}

          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 pt-2">
            <button
              type="button"
              onClick={handleYes}
              className="bg-green-600 hover:bg-green-700 dark:hover:bg-green-500 active:bg-green-800 text-white font-bold py-3.5 px-8 rounded-xl flex items-center gap-2 transform hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-green-600/20 dark:shadow-green-900/30 cursor-pointer text-sm sm:text-base"
            >
              {hasExternalUrl ? (
                <ExternalLink className="w-5 h-5" />
              ) : (
                <CheckCircle2 className="w-5 h-5" />
              )}
              <span>{primaryButtonLabel}</span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="bg-white dark:bg-gray-900 hover:bg-gray-100 dark:hover:bg-gray-800 active:bg-gray-200 dark:active:bg-gray-850 text-gray-700 dark:text-gray-200 border border-gray-300 dark:border-gray-700/80 font-semibold py-3.5 px-8 rounded-xl flex items-center gap-2 transform hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer text-sm sm:text-base shadow-sm"
            >
              <XCircle className="w-5 h-5 text-red-500 dark:text-red-400" />
              <span>Δεν με ενδιαφέρει, επόμενο</span>
            </button>

            {(activeData || history.length > 0) && (
              <button
                type="button"
                onClick={handleBack}
                className="bg-transparent hover:bg-gray-100 dark:bg-gray-950 dark:hover:bg-gray-900 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 border border-gray-300 dark:border-gray-800 font-medium py-3.5 px-6 rounded-xl flex items-center gap-2 transition-all cursor-pointer text-sm sm:text-base"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Έκανα λάθος. Πάμε πίσω</span>
              </button>
            )}
          </div>

          {(activeData || history.length > 0) && (
            <div className="pt-1">
              <button
                type="button"
                onClick={handleBackToStart}
                className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Επιστροφή στην αρχική οθόνη</span>
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer logoSrc={logo} />
    </div>
  );
}
