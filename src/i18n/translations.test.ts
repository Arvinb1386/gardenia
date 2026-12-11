import test from 'node:test';
import assert from 'node:assert/strict';
import { GARDEN_IDEAS, NEW_PLANTS } from '../data/plants';
import {
  TRANSLATIONS,
  formatLocaleText,
  resolveInitialLocale,
  toPersianDigits,
} from './translations';

test('toPersianDigits and formatLocaleText convert digits only for Persian locale', () => {
  assert.equal(toPersianDigits('250+'), '۲۵۰+');
  assert.equal(toPersianDigits('10.2k+'), '۱۰.۲k+');
  assert.equal(formatLocaleText('25%', 'fa'), '۲۵%');
  assert.equal(formatLocaleText('25%', 'en'), '25%');
});

test('resolveInitialLocale prefers query string over stored value and defaults to en', () => {
  assert.equal(resolveInitialLocale('?lang=fa', 'en'), 'fa');
  assert.equal(resolveInitialLocale('?lang=en', 'fa'), 'en');
  assert.equal(resolveInitialLocale('', 'fa'), 'fa');
  assert.equal(resolveInitialLocale('', null), 'en');
  assert.equal(resolveInitialLocale('?lang=fr', 'invalid'), 'en');
});

test('both en and fa dictionaries include translations for every plant and garden idea', () => {
  for (const locale of ['en', 'fa'] as const) {
    const dict = TRANSLATIONS[locale];
    for (const plant of NEW_PLANTS) {
      assert.ok(dict.plants[plant.id], `Missing ${locale} translation for plant ${plant.id}`);
      assert.ok(dict.plants[plant.id].name.length > 0);
      assert.ok(dict.plants[plant.id].description.length > 0);
    }
    for (const idea of GARDEN_IDEAS) {
      assert.ok(dict.ideas[idea.id], `Missing ${locale} translation for idea ${idea.id}`);
      assert.ok(dict.ideas[idea.id].title.length > 0);
    }
    assert.equal(dict.tutorialChapters.length, 3);
  }
});
