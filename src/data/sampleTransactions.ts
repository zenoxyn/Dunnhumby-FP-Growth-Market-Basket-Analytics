export interface TransactionPreset {
  id: string;
  name: string;
  description: string;
  defaultMinSupport: number;
  defaultMinConfidence: number;
  rawText: string;
}

function buildDunnhumbySampleText(): string {
  // Deterministic 200-basket corpus reflecting real Dunnhumby patterns
  // (including ~22% single-item baskets, fruit-to-bananas, buns pairs, milk pairs, soft drinks)
  const lines: string[] = [];
  for (let i = 0; i < 200; i++) {
    const basket: string[] = [];
    const mod = i % 20;

    // Single-item baskets (~22% -> 44 baskets)
    if (i % 9 === 0 || i % 11 === 0) {
      if (i % 3 === 0) basket.push('GASOLINE-REG UNLEADED');
      else if (i % 2 === 0) basket.push('BANANAS');
      else basket.push('FLUID MILK WHITE ONLY');
      lines.push(basket.join(', '));
      continue;
    }

    // Core produce + bananas patterns
    if (mod < 9) {
      basket.push('BANANAS');
      if (i % 3 === 0) basket.push('STRAWBERRIES');
      if (i % 4 === 0) basket.push('GRAPES WHITE');
      if (i % 5 === 0) basket.push('APPLES GALA (BULK&BAG)');
      if (i % 6 === 0) basket.push('CARROTS MINI PEELED');
      if (i % 7 === 0) basket.push('HEAD LETTUCE');
    }

    // Dairy & breakfast staples
    if (mod >= 5 && mod <= 14) {
      basket.push('FLUID MILK WHITE ONLY');
      if (i % 3 === 1) basket.push('CHOCOLATE MILK');
      if (i % 2 === 0) basket.push('EGGS - LARGE');
      if (i % 4 === 1) basket.push('MAINSTREAM WHITE BREAD');
      if (i % 5 === 2) basket.push('BANANAS');
    }

    // Cookout / Buns strong lift pair
    if (i % 10 === 2 || i % 10 === 7) {
      basket.push('HAMBURGER BUNS');
      basket.push('HOT DOG BUNS');
      if (i % 4 === 2) basket.push('SOFT DRINKS 12/18&15PK CAN CAR');
    }

    // Soft drinks multipack co-occurrence
    if (i % 12 === 3) {
      basket.push('SOFT DRINKS 12/18&15PK CAN CAR');
      basket.push('SOFT DRINKS 12/18PK CANISTER');
    }

    // Salad / fresh produce basket
    if (i % 8 === 5) {
      basket.push('CUCUMBERS');
      basket.push('TOMATOES HOTHOUSE ON THE VINE');
      basket.push('PEPPERS GREEN BELL');
      if (i % 16 === 5) basket.push('BANANAS');
    }

    if (basket.length === 0) {
      basket.push('MAINSTREAM WHITE BREAD', 'EGGS - X-LARGE');
    }

    lines.push(basket.join(', '));
  }
  return lines.join('\n');
}

const GROCERY_MINI_TEXT = [
  'BANANAS, STRAWBERRIES, FLUID MILK WHITE ONLY',
  'BANANAS, APPLES GALA (BULK&BAG), EGGS - LARGE',
  'BANANAS, GRAPES WHITE, STRAWBERRIES',
  'HAMBURGER BUNS, HOT DOG BUNS, SOFT DRINKS 12/18&15PK CAN CAR',
  'HAMBURGER BUNS, HOT DOG BUNS, FLUID MILK WHITE ONLY',
  'CHOCOLATE MILK, FLUID MILK WHITE ONLY, MAINSTREAM WHITE BREAD',
  'BANANAS, CARROTS MINI PEELED, CUCUMBERS',
  'BANANAS, STRAWBERRIES, CHOCOLATE MILK, FLUID MILK WHITE ONLY',
  'BANANAS, APPLES GALA (BULK&BAG), STRAWBERRIES',
  'HAMBURGER BUNS, HOT DOG BUNS',
  'GASOLINE-REG UNLEADED',
  'BANANAS, GRAPES WHITE, FLUID MILK WHITE ONLY',
  'EGGS - LARGE, MAINSTREAM WHITE BREAD, FLUID MILK WHITE ONLY',
  'BANANAS, CUCUMBERS, HEAD LETTUCE',
  'CHOCOLATE MILK, FLUID MILK WHITE ONLY, EGGS - LARGE',
].join('\n');

export const TRANSACTION_PRESETS: TransactionPreset[] = [
  {
    id: 'dunnhumby-sample',
    name: 'Dunnhumby Pattern Sample (200 baskets)',
    description:
      'Synthetic 200-basket sample modeled after the top Dunnhumby item frequencies, 22% single-item baskets, fruit-to-bananas rules, and buns pairs.',
    defaultMinSupport: 0.05,
    defaultMinConfidence: 0.3,
    rawText: buildDunnhumbySampleText(),
  },
  {
    id: 'grocery-mini',
    name: 'Compact Grocery Demo (15 baskets)',
    description:
      'Small 15-basket dataset ideal for verifying exact FP-Tree support counts, confidence, and lift calculations by hand.',
    defaultMinSupport: 0.13,
    defaultMinConfidence: 0.4,
    rawText: GROCERY_MINI_TEXT,
  },
];
