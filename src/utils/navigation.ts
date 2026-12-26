import type { CategoryEntry, Topic } from '../types.ts';

/**
 * Validates that a URL uses an explicit http: or https: protocol.
 * Prevents javascript:, data:, or other unsafe URI schemes in window.open.
 */
export function isSafeHttpUrl(rawUrl: string | undefined): rawUrl is string {
  if (!rawUrl || typeof rawUrl !== 'string') {
    return false;
  }
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/**
 * Type guard distinguishing a Topic (with optional subcategories/url) from a CategoryEntry.
 */
export function isTopic(item: Topic | CategoryEntry | null | undefined): item is Topic {
  return Boolean(item && !('file' in item));
}

/**
 * Resolves the currently displayed topic or category from navigation indices.
 */
export function resolveCurrentItem(
  activeData: Topic[] | null,
  categories: CategoryEntry[],
  topLevelIndex: number,
  subPath: number[],
): Topic | CategoryEntry | null {
  if (!activeData) {
    return categories[topLevelIndex] ?? null;
  }

  let current: Topic | undefined = activeData[topLevelIndex];
  if (!current) {
    return null;
  }

  for (const index of subPath) {
    if (!current.subcategories || !current.subcategories[index]) {
      return current;
    }
    current = current.subcategories[index];
  }

  return current;
}

/**
 * Computes the next cyclic navigation position at the active depth level.
 */
export function getNextNavigation(
  activeData: Topic[] | null,
  categoriesLength: number,
  topLevelIndex: number,
  subPath: number[],
): { topLevelIndex: number; subPath: number[] } {
  if (!activeData) {
    if (categoriesLength <= 0) {
      return { topLevelIndex: 0, subPath: [] };
    }
    return {
      topLevelIndex: (topLevelIndex + 1) % categoriesLength,
      subPath: [],
    };
  }

  if (subPath.length === 0) {
    if (activeData.length <= 0) {
      return { topLevelIndex: 0, subPath: [] };
    }
    return {
      topLevelIndex: (topLevelIndex + 1) % activeData.length,
      subPath: [],
    };
  }

  let parent: Topic | undefined = activeData[topLevelIndex];
  for (let i = 0; i < subPath.length - 1; i++) {
    parent = parent?.subcategories?.[subPath[i]];
  }

  const siblingsLength = parent?.subcategories?.length ?? 0;
  if (siblingsLength <= 0) {
    return { topLevelIndex, subPath };
  }

  const currentIndex = subPath[subPath.length - 1];
  const nextPath = [...subPath];
  nextPath[nextPath.length - 1] = (currentIndex + 1) % siblingsLength;

  return { topLevelIndex, subPath: nextPath };
}

/**
 * Determines the current 1-3 wizard step.
 */
export function getCurrentStep(
  activeData: Topic[] | null,
  currentItem: Topic | CategoryEntry | null,
): 1 | 2 | 3 {
  if (!activeData) {
    return 1;
  }
  if (isTopic(currentItem) && currentItem.subcategories && currentItem.subcategories.length > 0) {
    return 2;
  }
  return 3;
}
