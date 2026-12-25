import type { ContactItem, NavItem } from '../data/portfolio';

export function isSafeExternalUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function formatDisplayUrl(url: string): string {
  return url.replace(/^https?:\/\//, '');
}

export function getInvalidNavTargets(
  items: NavItem[],
  validSectionIds: string[],
): string[] {
  const idSet = new Set(validSectionIds);
  return items
    .map((item) => item.href)
    .filter((href) => !href.startsWith('#') || !idSet.has(href.slice(1)));
}

export function validateContactItems(items: ContactItem[]): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  for (const item of items) {
    if (!item.label.trim()) {
      errors.push(`Contact item for "${item.platform}" must have a label.`);
    }
    if (!item.href || !isSafeExternalUrl(item.href)) {
      errors.push(`Active contact "${item.label}" must have a valid https URL.`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
