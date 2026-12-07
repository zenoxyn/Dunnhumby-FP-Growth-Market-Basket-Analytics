import test from 'node:test';
import assert from 'node:assert/strict';
import { DICTIONARIES, parseLanguageParam, resolveInitialLanguage } from './index';

test('parseLanguageParam validates supported EN and ID codes cleanly', () => {
  assert.equal(parseLanguageParam('en'), 'en');
  assert.equal(parseLanguageParam('ID'), 'id');
  assert.equal(parseLanguageParam(' id '), 'id');
  assert.equal(parseLanguageParam('fr'), null);
  assert.equal(parseLanguageParam(null), null);
});

test('resolveInitialLanguage prioritizes URL ?lang param over stored value and defaults to en', () => {
  assert.equal(resolveInitialLanguage('?lang=id', 'en'), 'id');
  assert.equal(resolveInitialLanguage('?lang=en', 'id'), 'en');
  assert.equal(resolveInitialLanguage('', 'id'), 'id');
  assert.equal(resolveInitialLanguage('?foo=bar', null), 'en');
});

test('EN and ID dictionaries maintain exact structural parity across all showcase sections', () => {
  const { en, id } = DICTIONARIES;
  assert.equal(en.sections.length, 10);
  assert.equal(id.sections.length, 10);
  assert.equal(en.overview.pillars.length, id.overview.pillars.length);
  assert.equal(en.dataset.cases.length, id.dataset.cases.length);
  assert.equal(en.pipeline.stages.length, 8);
  assert.equal(id.pipeline.stages.length, 8);
  assert.equal(en.algorithm.metrics.length, id.algorithm.metrics.length);
  assert.equal(en.algorithm.steps.length, id.algorithm.steps.length);
  assert.equal(en.insights.cards.length, id.insights.cards.length);
  assert.equal(en.deepDive.limitations.length, id.deepDive.limitations.length);
  assert.equal(en.conclusion.artifacts.length, id.conclusion.artifacts.length);
  assert.equal(en.conclusion.team.length, id.conclusion.team.length);
});
