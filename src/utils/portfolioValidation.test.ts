import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CONTACT_ITEMS,
  HERO_LINKS,
  NAV_ITEMS,
  PROJECTS,
  SECTION_IDS,
} from '../data/portfolio';
import {
  formatDisplayUrl,
  getInvalidNavTargets,
  isSafeExternalUrl,
  validateContactItems,
} from './portfolioValidation';

test('all navigation and hero anchor links point to real section IDs', () => {
  const validIds = Object.values(SECTION_IDS);
  assert.deepEqual(getInvalidNavTargets(NAV_ITEMS, validIds), []);
  assert.deepEqual(getInvalidNavTargets(HERO_LINKS, validIds), []);
});

test('all project URLs use safe HTTPS links', () => {
  for (const project of PROJECTS) {
    assert.equal(isSafeExternalUrl(project.url), true, project.url);
  }
});

test('contact items include only confirmed social links with valid HTTPS URLs', () => {
  const result = validateContactItems(CONTACT_ITEMS);
  assert.equal(result.valid, true, result.errors.join('; '));

  assert.deepEqual(
    CONTACT_ITEMS.map((item) => ({
      platform: item.platform,
      label: item.label,
      href: item.href,
    })),
    [
      {
        platform: 'linkedin',
        label: 'LinkedIn',
        href: 'https://so.linkedin.com/in/shuayb-abdirahman-hussein-3a74643b2',
      },
      {
        platform: 'github',
        label: 'GitHub',
        href: 'https://github.com/ShuaybAbdirahman',
      },
      {
        platform: 'facebook',
        label: 'Facebook',
        href: 'https://www.facebook.com/share/1AJa1RmKEN/',
      },
    ],
  );
});

test('formatDisplayUrl strips protocol cleanly', () => {
  assert.equal(
    formatDisplayUrl('https://shuaybabdirahman.github.io/Faculty-quiz/'),
    'shuaybabdirahman.github.io/Faculty-quiz/',
  );
  assert.equal(
    formatDisplayUrl('https://so.linkedin.com/in/shuayb-abdirahman-hussein-3a74643b2'),
    'so.linkedin.com/in/shuayb-abdirahman-hussein-3a74643b2',
  );
});

test('isSafeExternalUrl rejects non-https protocols and invalid URLs', () => {
  assert.equal(isSafeExternalUrl('javascript:alert(1)'), false);
  assert.equal(isSafeExternalUrl('http://example.com'), false);
  assert.equal(isSafeExternalUrl('not-a-url'), false);
});
