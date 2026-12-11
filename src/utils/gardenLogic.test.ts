import test from 'node:test';
import assert from 'node:assert/strict';
import { NEW_PLANTS } from '../data/plants';
import {
  filterPlants,
  getMoistureStatus,
  identifyPlantByTraits,
  toggleFavoriteId,
  validateContactForm,
  validateEmail,
} from './gardenLogic';

test('validateEmail rejects empty and malformed addresses and accepts valid emails', () => {
  assert.equal(validateEmail('').valid, false);
  assert.equal(validateEmail('   ').valid, false);
  assert.equal(validateEmail('not-an-email').valid, false);
  assert.equal(validateEmail('flora@gardenia').valid, false);
  assert.equal(validateEmail('flora@gardenia.co').valid, true);
  assert.equal(validateEmail('  hello@gardenia.studio  ').valid, true);
});

test('validateContactForm flags missing fields and passes valid submissions', () => {
  const invalid = validateContactForm({ name: 'A', email: 'bad', message: 'Hi' });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Elena Vance',
    email: 'elena@gardenia.co',
    message: 'I would like help designing a sunlit courtyard garden.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('toggleFavoriteId adds and removes plant IDs without mutating input', () => {
  const initial = ['peperomia-emerald'];
  const added = toggleFavoriteId(initial, 'fiddle-leaf-fig');
  assert.deepEqual(added, ['peperomia-emerald', 'fiddle-leaf-fig']);
  assert.deepEqual(initial, ['peperomia-emerald']);

  const removed = toggleFavoriteId(added, 'peperomia-emerald');
  assert.deepEqual(removed, ['fiddle-leaf-fig']);
});

test('filterPlants filters by light, moisture, pet friendliness, and text query', () => {
  const bright = filterPlants(NEW_PLANTS, { light: 'Bright Indirect' });
  assert.equal(bright.length, 1);
  assert.equal(bright[0].id, 'fiddle-leaf-fig');

  const petSafe = filterPlants(NEW_PLANTS, { petFriendlyOnly: true });
  assert.equal(petSafe.length, 3);

  const search = filterPlants(NEW_PLANTS, { query: 'calathea' });
  assert.equal(search.length, 1);
  assert.equal(search[0].id, 'calathea-orbifolia');
});

test('identifyPlantByTraits matches exact leaf pattern and light profile', () => {
  const result = identifyPlantByTraits(NEW_PLANTS, {
    leafPattern: 'Striped Emerald',
    light: 'Low',
  });
  assert.equal(result.id, 'calathea-orbifolia');

  const fallbackPattern = identifyPlantByTraits(NEW_PLANTS, {
    leafPattern: 'Glossy Dewy',
    light: 'Low',
  });
  assert.equal(fallbackPattern.id, 'fiddle-leaf-fig');
});

test('getMoistureStatus classifies boundary moisture values accurately', () => {
  assert.equal(getMoistureStatus(24, 25, 60), 'Low');
  assert.equal(getMoistureStatus(25, 25, 60), 'Optimal');
  assert.equal(getMoistureStatus(60, 25, 60), 'Optimal');
  assert.equal(getMoistureStatus(61, 25, 60), 'High');
});
