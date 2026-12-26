import assert from 'node:assert/strict';
import test from 'node:test';
import type { CategoryEntry, Topic } from '../types.ts';
import {
  getCurrentStep,
  getNextNavigation,
  isSafeHttpUrl,
  resolveCurrentItem,
} from './navigation.ts';

const sampleCategories: CategoryEntry[] = [
  { id: 'daily', title: 'Daily', description: 'Daily desc', file: 'data_daily.json' },
  { id: 'business', title: 'Business', description: 'Business desc', file: 'data_business.json' },
];

const sampleTopics: Topic[] = [
  {
    id: 'office',
    title: 'Office Suites',
    description: 'Office desc',
    subcategories: [
      { id: 'libreoffice', title: 'LibreOffice', description: 'LO desc', url: 'https://el.libreoffice.org/' },
      { id: 'onlyoffice', title: 'ONLYOFFICE', description: 'OO desc', url: 'https://www.onlyoffice.com/' },
    ],
  },
  {
    id: 'browser',
    title: 'Browsers',
    description: 'Browser desc',
    url: 'https://www.mozilla.org/',
  },
];

test('isSafeHttpUrl allows http and https URLs and rejects unsafe schemes', () => {
  assert.equal(isSafeHttpUrl('https://el.libreoffice.org/'), true);
  assert.equal(isSafeHttpUrl('http://example.com'), true);
  assert.equal(isSafeHttpUrl('javascript:alert(1)'), false);
  assert.equal(isSafeHttpUrl('data:text/html,<script>alert(1)</script>'), false);
  assert.equal(isSafeHttpUrl(''), false);
  assert.equal(isSafeHttpUrl(undefined), false);
  assert.equal(isSafeHttpUrl('not-a-url'), false);
});

test('resolveCurrentItem resolves categories, top-level topics, and nested subcategories', () => {
  assert.equal(resolveCurrentItem(null, sampleCategories, 0, [])?.id, 'daily');
  assert.equal(resolveCurrentItem(null, sampleCategories, 1, [])?.id, 'business');
  assert.equal(resolveCurrentItem(sampleTopics, sampleCategories, 0, [])?.id, 'office');
  assert.equal(resolveCurrentItem(sampleTopics, sampleCategories, 0, [1])?.id, 'onlyoffice');
  assert.equal(resolveCurrentItem(sampleTopics, sampleCategories, 99, []), null);
});

test('getNextNavigation cycles cleanly at each level without out-of-bounds errors', () => {
  assert.deepEqual(getNextNavigation(null, 2, 0, []), { topLevelIndex: 1, subPath: [] });
  assert.deepEqual(getNextNavigation(null, 2, 1, []), { topLevelIndex: 0, subPath: [] });

  assert.deepEqual(getNextNavigation(sampleTopics, 2, 0, []), { topLevelIndex: 1, subPath: [] });
  assert.deepEqual(getNextNavigation(sampleTopics, 2, 1, []), { topLevelIndex: 0, subPath: [] });

  assert.deepEqual(getNextNavigation(sampleTopics, 2, 0, [0]), { topLevelIndex: 0, subPath: [1] });
  assert.deepEqual(getNextNavigation(sampleTopics, 2, 0, [1]), { topLevelIndex: 0, subPath: [0] });

  // Empty array guard
  assert.deepEqual(getNextNavigation([], 0, 0, []), { topLevelIndex: 0, subPath: [] });
});

test('getCurrentStep returns 1, 2, or 3 based on activeData and subcategories', () => {
  assert.equal(getCurrentStep(null, sampleCategories[0]), 1);
  assert.equal(getCurrentStep(sampleTopics, sampleTopics[0]), 2);
  assert.equal(getCurrentStep(sampleTopics, sampleTopics[0].subcategories![0]), 3);
  assert.equal(getCurrentStep(sampleTopics, sampleTopics[1]), 3);
});
