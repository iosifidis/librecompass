import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import type { CategoryEntry, Topic } from '../types';
import { isTopic } from '../utils/navigation';

interface TopicCardProps {
  item: Topic | CategoryEntry;
  isActive: boolean;
}

export function TopicCard({ item, isActive }: TopicCardProps) {
  const topicItem = isTopic(item) ? item : null;
  const isFinalRecommendation = Boolean(isActive && topicItem && !topicItem.subcategories?.length);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={`${item.id}-${isActive ? 'active' : 'idle'}`}
        initial={{ opacity: 0, y: 12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -12, scale: 0.98 }}
        transition={{ duration: 0.2 }}
        className="bg-white dark:bg-gradient-to-b dark:from-gray-900/95 dark:to-gray-950/95 p-8 sm:p-12 rounded-2xl shadow-xl dark:shadow-2xl text-gray-900 dark:text-white border border-gray-200/90 dark:border-green-500/30 relative overflow-hidden backdrop-blur-md transition-colors"
      >
        <div className="pointer-events-none absolute -top-24 -right-24 w-60 h-60 bg-green-500/5 dark:bg-green-500/10 rounded-full blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 w-60 h-60 bg-emerald-500/5 dark:bg-emerald-500/10 rounded-full blur-3xl" />

        {isFinalRecommendation && (
          <div className="absolute top-0 right-0 bg-green-600 text-white px-4 py-1.5 text-[10px] font-extrabold uppercase tracking-wider rounded-bl-xl shadow-md flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            <span>Πρόταση Libre</span>
          </div>
        )}

        <h2 className="text-3xl sm:text-5xl font-black mb-5 leading-tight text-green-600 dark:text-green-400 tracking-tight">
          {item.title}
        </h2>

        {topicItem?.commercial_equivalent && (
          <div className="inline-flex items-center gap-2 bg-amber-50 dark:bg-amber-500/10 text-amber-900 dark:text-amber-300 px-4 py-2 rounded-xl font-semibold text-xs sm:text-sm mb-6 border border-amber-200 dark:border-amber-500/25 shadow-sm">
            <Sparkles className="w-4 h-4 text-amber-500 dark:text-amber-400 flex-shrink-0" />
            <span>
              ΑΝΤΙΚΑΘΙΣΤΑ:{' '}
              <strong className="text-gray-900 dark:text-white font-bold">
                {topicItem.commercial_equivalent}
              </strong>
            </span>
          </div>
        )}

        <p className="text-base sm:text-xl font-normal leading-relaxed text-gray-700 dark:text-gray-200 opacity-95 max-w-2xl mx-auto">
          {item.description}
        </p>
      </motion.div>
    </AnimatePresence>
  );
}
