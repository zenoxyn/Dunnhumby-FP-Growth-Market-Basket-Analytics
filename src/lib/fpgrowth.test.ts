import test from 'node:test';
import assert from 'node:assert/strict';
import {
  runFpGrowth,
  parseTransactionsInput,
  recommendFromRepoRules,
  filterAndSortRepoRules,
} from './fpgrowth';

test('runFpGrowth deduplicates basket items (collect_set) and computes exact frequent itemsets', () => {
  const baskets = [
    ['Bread', 'Milk', 'Milk'], // Milk duplicated -> counts once per basket
    ['Bread', 'Diaper', 'Beer', 'Eggs'],
    ['Milk', 'Diaper', 'Beer', 'Cola'],
    ['Bread', 'Milk', 'Diaper', 'Beer'],
    ['Bread', 'Milk', 'Diaper', 'Cola'],
  ];

  const res = runFpGrowth(baskets, {
    minSupport: 0.6, // >= 3 out of 5 baskets
    minConfidence: 0.7,
    minItemsPerBasket: 1,
  });

  assert.equal(res.totalBaskets, 5);
  assert.equal(res.usedBaskets, 5);
  assert.equal(res.minSupportCount, 3);

  const findItemset = (items: string[]) =>
    res.itemsets.find((is) => is.items.join('|') === items.sort().join('|'));

  assert.equal(findItemset(['Bread'])?.freq, 4);
  assert.equal(findItemset(['Milk'])?.freq, 4);
  assert.equal(findItemset(['Diaper'])?.freq, 4);
  assert.equal(findItemset(['Beer'])?.freq, 3);
  assert.equal(findItemset(['Bread', 'Milk'])?.freq, 3);
  assert.equal(findItemset(['Diaper', 'Beer'])?.freq, 3);

  // Beer -> Diaper: support 3/5 = 0.6, conf 3/3 = 1.0, lift = 1.0 / 0.8 = 1.25
  const beerToDiaper = res.rules.find(
    (r) => r.antecedentLabel === 'Beer' && r.consequentLabel === 'Diaper'
  );
  assert.ok(beerToDiaper);
  assert.ok(Math.abs(beerToDiaper.support - 0.6) < 1e-9);
  assert.ok(Math.abs(beerToDiaper.confidence - 1.0) < 1e-9);
  assert.ok(Math.abs(beerToDiaper.lift - 1.25) < 1e-9);
});

test('minItemsPerBasket=2 filters single-item baskets and adjusts support denominator', () => {
  const baskets = [
    ['Bananas'],
    ['Bananas'],
    ['Apples', 'Bananas'],
    ['Apples', 'Bananas'],
    ['Milk', 'Bread'],
  ];

  const withMin1 = runFpGrowth(baskets, {
    minSupport: 0.4,
    minConfidence: 0.5,
    minItemsPerBasket: 1,
  });
  assert.equal(withMin1.usedBaskets, 5);
  assert.equal(withMin1.excludedBaskets, 0);

  const withMin2 = runFpGrowth(baskets, {
    minSupport: 0.4,
    minConfidence: 0.5,
    minItemsPerBasket: 2,
  });
  assert.equal(withMin2.usedBaskets, 3);
  assert.equal(withMin2.excludedBaskets, 2);

  // In min2, Apples+Bananas appears in 2/3 baskets = 0.6667
  const applesBananas = withMin2.itemsets.find(
    (is) => is.items.join('|') === 'Apples|Bananas'
  );
  assert.ok(applesBananas);
  assert.ok(Math.abs(applesBananas.support - 2 / 3) < 1e-9);
});

test('parseTransactionsInput parses both basket lines and 2-column CSV', () => {
  const lineResult = parseTransactionsInput(
    '# comment\nBANANAS, STRAWBERRIES\nMILK; BREAD\n'
  );
  assert.equal(lineResult.format, 'basket-lines');
  assert.deepEqual(lineResult.baskets, [
    ['BANANAS', 'STRAWBERRIES'],
    ['MILK', 'BREAD'],
  ]);

  const csvResult = parseTransactionsInput(
    'BASKET_ID,PRODUCT_NAME\nB1,BANANAS\nB1,STRAWBERRIES\nB2,MILK\n'
  );
  assert.equal(csvResult.format, 'csv-pairs');
  assert.deepEqual(csvResult.baskets, [['BANANAS', 'STRAWBERRIES'], ['MILK']]);
});

test('recommendFromRepoRules ranks unseen consequent items by lift and excludes cart items', () => {
  const rules = [
    {
      antecedent_readable: '826249 - HAMBURGER BUNS',
      consequent_readable: '1098066 - HOT DOG BUNS',
      support: 0.0056,
      confidence: 0.28,
      lift: 15.38,
    },
    {
      antecedent_readable: '901062 - APPLES GALA (BULK&BAG)',
      consequent_readable: '1082185 - BANANAS',
      support: 0.0039,
      confidence: 0.51,
      lift: 4.74,
    },
  ];

  const recs = recommendFromRepoRules(['826249 - HAMBURGER BUNS'], rules);
  assert.equal(recs.length, 1);
  assert.equal(recs[0].item, '1098066 - HOT DOG BUNS');
  assert.equal(recs[0].bestLift, 15.38);

  // If consequent is already in cart, do not recommend it again
  const emptyRecs = recommendFromRepoRules(
    ['826249 - HAMBURGER BUNS', '1098066 - HOT DOG BUNS'],
    rules
  );
  assert.equal(emptyRecs.length, 0);
});

test('filterAndSortRepoRules filters by search query, lift, and confidence', () => {
  const rules = [
    {
      antecedent_readable: 'GRAPES WHITE',
      consequent_readable: 'BANANAS',
      support: 0.006,
      confidence: 0.45,
      lift: 4.19,
    },
    {
      antecedent_readable: 'HAMBURGER BUNS',
      consequent_readable: 'HOT DOG BUNS',
      support: 0.0056,
      confidence: 0.28,
      lift: 15.38,
    },
  ];

  const bananasOnly = filterAndSortRepoRules(rules, {
    search: 'banana',
    minLift: 1,
    minConfidence: 0.2,
    sortBy: 'lift',
  });
  assert.equal(bananasOnly.length, 1);
  assert.equal(bananasOnly[0].antecedent_readable, 'GRAPES WHITE');

  const sortedByConfidence = filterAndSortRepoRules(rules, {
    search: '',
    minLift: 1,
    minConfidence: 0.2,
    sortBy: 'confidence',
  });
  assert.equal(sortedByConfidence[0].antecedent_readable, 'GRAPES WHITE');
});
