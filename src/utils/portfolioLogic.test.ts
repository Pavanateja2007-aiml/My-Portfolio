import test from 'node:test';
import assert from 'node:assert/strict';
import {
  resolveInitialTheme,
  toggleThemeMode,
  getAdjacentPhotoIndex,
  hasDecorativeLeadingNumber,
} from './portfolioLogic';
import {
  PROJECTS,
  EDUCATION,
  SKILL_CATEGORIES,
  EXPERIENCES,
  CERTIFICATES,
  PHOTOGRAPHS,
} from '../data/profileData';

test('theme helpers respect stored preference and toggle cleanly', () => {
  assert.equal(resolveInitialTheme('light', true), 'light');
  assert.equal(resolveInitialTheme('dark', false), 'dark');
  assert.equal(resolveInitialTheme(null, true), 'dark');
  assert.equal(resolveInitialTheme(undefined, false), 'light');
  assert.equal(toggleThemeMode('dark'), 'light');
  assert.equal(toggleThemeMode('light'), 'dark');
});

test('circular lightbox index navigation wraps cleanly across six photographs', () => {
  assert.equal(getAdjacentPhotoIndex(0, 6, 'prev'), 5);
  assert.equal(getAdjacentPhotoIndex(5, 6, 'next'), 0);
  assert.equal(getAdjacentPhotoIndex(2, 6, 'next'), 3);
  assert.equal(getAdjacentPhotoIndex(0, 0, 'next'), -1);
});

test('portfolio data satisfies exact item counts and zero decorative numbering', () => {
  assert.equal(PROJECTS.length, 9);
  assert.equal(EDUCATION.length, 3);
  assert.equal(SKILL_CATEGORIES.length, 9);
  assert.equal(EXPERIENCES.length, 7);
  assert.equal(CERTIFICATES.length, 7);
  assert.equal(PHOTOGRAPHS.length, 6);

  const uniquePhotoSources = new Set(PHOTOGRAPHS.map((p) => p.src));
  assert.equal(uniquePhotoSources.size, 6);

  for (const project of PROJECTS) {
    assert.equal(hasDecorativeLeadingNumber(project.title), false);
  }
  for (const edu of EDUCATION) {
    assert.equal(hasDecorativeLeadingNumber(edu.institution), false);
  }
  for (const group of SKILL_CATEGORIES) {
    assert.equal(hasDecorativeLeadingNumber(group.category), false);
  }
  for (const exp of EXPERIENCES) {
    assert.equal(hasDecorativeLeadingNumber(exp.organization), false);
  }
  for (const cert of CERTIFICATES) {
    assert.equal(hasDecorativeLeadingNumber(cert.title), false);
  }
});
