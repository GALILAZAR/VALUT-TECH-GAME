import assert from 'node:assert/strict';
import test from 'node:test';
import { CARD_TYPES, DIFFICULTIES } from '../src/data/cards.js';

test('card types have unique identifiers and SVG icons', () => {
  const types = CARD_TYPES.map(({ type }) => type);

  assert.equal(new Set(types).size, CARD_TYPES.length);
  assert.ok(CARD_TYPES.every(({ name, icon }) => name && icon.includes('<svg')));
});

test('difficulty card counts match their pair counts and grid dimensions', () => {
  for (const [difficulty, config] of Object.entries(DIFFICULTIES)) {
    assert.equal(config.cards, config.pairs * 2, `${difficulty} pair count`);
    assert.equal(config.cards, config.rows * config.cols, `${difficulty} grid size`);
    assert.ok(config.pairs <= CARD_TYPES.length, `${difficulty} available card types`);
  }
});
