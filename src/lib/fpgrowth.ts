export interface FrequentItemset {
  items: string[];
  freq: number;
  support: number;
  length: number;
}

export interface AssociationRule {
  id: string;
  antecedent: string[];
  consequent: string[];
  antecedentLabel: string;
  consequentLabel: string;
  support: number;
  supportCount: number;
  confidence: number;
  lift: number;
  leverage: number;
}

export interface FpGrowthParams {
  minSupport: number;
  minConfidence: number;
  minItemsPerBasket?: number;
  maxItemsetLength?: number;
}

export interface FpGrowthResult {
  totalBaskets: number;
  usedBaskets: number;
  excludedBaskets: number;
  uniqueItems: number;
  minSupportCount: number;
  itemsets: FrequentItemset[];
  rules: AssociationRule[];
  timingMs: {
    prepare: number;
    fit: number;
    rules: number;
    total: number;
  };
}

export interface RecommendationItem {
  item: string;
  bestLift: number;
  bestConfidence: number;
  bestSupport: number;
  matchedAntecedent: string;
  ruleCount: number;
}

interface FpNode {
  item: string | null;
  count: number;
  parent: FpNode | null;
  children: Map<string, FpNode>;
  link: FpNode | null;
}

interface HeaderEntry {
  item: string;
  count: number;
  head: FpNode | null;
  tail: FpNode | null;
}

function makeNode(item: string | null, count: number, parent: FpNode | null): FpNode {
  return {
    item,
    count,
    parent,
    children: new Map(),
    link: null,
  };
}

function buildFpTree(
  weightedTransactions: Array<{ items: string[]; weight: number }>,
  minSupportCount: number
): { root: FpNode; headers: HeaderEntry[]; orderMap: Map<string, number> } | null {
  const counts = new Map<string, number>();
  for (const tx of weightedTransactions) {
    for (const item of tx.items) {
      counts.set(item, (counts.get(item) ?? 0) + tx.weight);
    }
  }

  const frequentItems = Array.from(counts.entries())
    .filter(([, count]) => count >= minSupportCount)
    .sort((a, b) => (b[1] !== a[1] ? b[1] - a[1] : a[0].localeCompare(b[0])));

  if (frequentItems.length === 0) {
    return null;
  }

  const orderMap = new Map<string, number>();
  const headerMap = new Map<string, HeaderEntry>();
  const headers: HeaderEntry[] = frequentItems.map(([item, count], idx) => {
    orderMap.set(item, idx);
    const entry: HeaderEntry = { item, count, head: null, tail: null };
    headerMap.set(item, entry);
    return entry;
  });

  const root = makeNode(null, 0, null);

  for (const tx of weightedTransactions) {
    const filtered = tx.items
      .filter((item) => orderMap.has(item))
      .sort((a, b) => orderMap.get(a)! - orderMap.get(b)!);

    if (filtered.length === 0) continue;

    let current = root;
    for (const item of filtered) {
      let child = current.children.get(item);
      if (child) {
        child.count += tx.weight;
      } else {
        child = makeNode(item, tx.weight, current);
        current.children.set(item, child);
        const header = headerMap.get(item)!;
        if (!header.head) {
          header.head = child;
          header.tail = child;
        } else {
          header.tail!.link = child;
          header.tail = child;
        }
      }
      current = child;
    }
  }

  return { root, headers, orderMap };
}

function mineFpTree(
  headers: HeaderEntry[],
  minSupportCount: number,
  prefix: string[],
  maxItemsetLength: number,
  collected: Map<string, { items: string[]; freq: number }>
): void {
  // Traverse header table from least frequent to most frequent
  for (let i = headers.length - 1; i >= 0; i--) {
    const entry = headers[i];
    const newPattern = [...prefix, entry.item].sort((a, b) => a.localeCompare(b));
    const key = newPattern.join('\u0001');
    const existing = collected.get(key);
    if (!existing || entry.count > existing.freq) {
      collected.set(key, { items: newPattern, freq: entry.count });
    }

    if (newPattern.length >= maxItemsetLength) {
      continue;
    }

    // Build conditional pattern base
    const conditionalTransactions: Array<{ items: string[]; weight: number }> = [];
    let node = entry.head;
    while (node) {
      const weight = node.count;
      const path: string[] = [];
      let parent = node.parent;
      while (parent && parent.item !== null) {
        path.push(parent.item);
        parent = parent.parent;
      }
      if (path.length > 0) {
        conditionalTransactions.push({ items: path, weight });
      }
      node = node.link;
    }

    if (conditionalTransactions.length > 0) {
      const condTree = buildFpTree(conditionalTransactions, minSupportCount);
      if (condTree) {
        mineFpTree(
          condTree.headers,
          minSupportCount,
          newPattern,
          maxItemsetLength,
          collected
        );
      }
    }
  }
}

export function runFpGrowth(
  rawBaskets: string[][],
  params: FpGrowthParams
): FpGrowthResult {
  const tStart = performance.now();
  const minSupport = Math.max(0.0001, Math.min(1, params.minSupport));
  const minConfidence = Math.max(0, Math.min(1, params.minConfidence));
  const minItemsPerBasket = Math.max(1, Math.floor(params.minItemsPerBasket ?? 1));
  const maxItemsetLength = Math.max(2, Math.floor(params.maxItemsetLength ?? 5));

  // 1. Deduplicate items within each basket (Spark collect_set semantics)
  const deduplicated: string[][] = [];
  const allUniqueItems = new Set<string>();

  for (const basket of rawBaskets) {
    const itemSet = new Set<string>();
    for (const rawItem of basket) {
      const cleaned = rawItem.trim();
      if (cleaned.length > 0) {
        itemSet.add(cleaned);
        allUniqueItems.add(cleaned);
      }
    }
    if (itemSet.size > 0) {
      deduplicated.push(Array.from(itemSet));
    }
  }

  const totalBaskets = deduplicated.length;
  const usedBasketsList = deduplicated.filter((b) => b.length >= minItemsPerBasket);
  const usedBaskets = usedBasketsList.length;
  const excludedBaskets = totalBaskets - usedBaskets;

  const tPrepareEnd = performance.now();

  if (usedBaskets === 0) {
    return {
      totalBaskets,
      usedBaskets: 0,
      excludedBaskets,
      uniqueItems: allUniqueItems.size,
      minSupportCount: 0,
      itemsets: [],
      rules: [],
      timingMs: {
        prepare: Number((tPrepareEnd - tStart).toFixed(3)),
        fit: 0,
        rules: 0,
        total: Number((tPrepareEnd - tStart).toFixed(3)),
      },
    };
  }

  // Exact support threshold matching Spark MLlib: support >= minSupport
  const minSupportCount = Math.max(1, Math.ceil(minSupport * usedBaskets - 1e-12));

  const weighted = usedBasketsList.map((items) => ({ items, weight: 1 }));
  const tree = buildFpTree(weighted, minSupportCount);
  const collected = new Map<string, { items: string[]; freq: number }>();

  if (tree) {
    mineFpTree(tree.headers, minSupportCount, [], maxItemsetLength, collected);
  }

  const itemsets: FrequentItemset[] = Array.from(collected.values())
    .map((entry) => ({
      items: entry.items,
      freq: entry.freq,
      support: entry.freq / usedBaskets,
      length: entry.items.length,
    }))
    .sort((a, b) => {
      if (b.freq !== a.freq) return b.freq - a.freq;
      if (a.length !== b.length) return a.length - b.length;
      return a.items.join(',').localeCompare(b.items.join(','));
    });

  const tFitEnd = performance.now();

  // Lookup map for support counts of any sorted itemset key
  const freqLookup = new Map<string, number>();
  for (const iset of itemsets) {
    freqLookup.set(iset.items.join('\u0001'), iset.freq);
  }

  // 2. Generate association rules from itemsets of length >= 2
  const rules: AssociationRule[] = [];
  for (const iset of itemsets) {
    if (iset.length < 2) continue;
    const n = iset.items.length;
    const totalMasks = 1 << n;

    for (let mask = 1; mask < totalMasks - 1; mask++) {
      const antecedent: string[] = [];
      const consequent: string[] = [];
      for (let bit = 0; bit < n; bit++) {
        if ((mask & (1 << bit)) !== 0) {
          antecedent.push(iset.items[bit]);
        } else {
          consequent.push(iset.items[bit]);
        }
      }

      const antKey = antecedent.join('\u0001');
      const consKey = consequent.join('\u0001');
      const antFreq = freqLookup.get(antKey);
      const consFreq = freqLookup.get(consKey);

      if (!antFreq || !consFreq) continue;

      const support = iset.freq / usedBaskets;
      const antSupport = antFreq / usedBaskets;
      const consSupport = consFreq / usedBaskets;
      const confidence = iset.freq / antFreq;

      if (confidence + 1e-12 < minConfidence) continue;

      const lift = confidence / consSupport;
      const leverage = support - antSupport * consSupport;
      const antecedentLabel = antecedent.join(', ');
      const consequentLabel = consequent.join(', ');

      rules.push({
        id: `${antecedentLabel}=>${consequentLabel}`,
        antecedent,
        consequent,
        antecedentLabel,
        consequentLabel,
        support,
        supportCount: iset.freq,
        confidence,
        lift,
        leverage,
      });
    }
  }

  rules.sort((a, b) => {
    if (Math.abs(b.lift - a.lift) > 1e-12) return b.lift - a.lift;
    if (Math.abs(b.confidence - a.confidence) > 1e-12) return b.confidence - a.confidence;
    return b.support - a.support;
  });

  const tRulesEnd = performance.now();

  return {
    totalBaskets,
    usedBaskets,
    excludedBaskets,
    uniqueItems: allUniqueItems.size,
    minSupportCount,
    itemsets,
    rules,
    timingMs: {
      prepare: Number((tPrepareEnd - tStart).toFixed(3)),
      fit: Number((tFitEnd - tPrepareEnd).toFixed(3)),
      rules: Number((tRulesEnd - tFitEnd).toFixed(3)),
      total: Number((tRulesEnd - tStart).toFixed(3)),
    },
  };
}

export function parseTransactionsInput(rawText: string): {
  baskets: string[][];
  format: 'csv-pairs' | 'basket-lines';
} {
  const lines = rawText
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length > 0 && !l.startsWith('#'));

  if (lines.length === 0) {
    return { baskets: [], format: 'basket-lines' };
  }

  // Detect 2-column CSV with header like "BASKET_ID,PRODUCT" or "transaction_id,item"
  const firstParts = lines[0].split(',').map((p) => p.trim().toLowerCase());
  const looksLikePairHeader =
    firstParts.length === 2 &&
    (firstParts[0].includes('basket') ||
      firstParts[0].includes('tx') ||
      firstParts[0].includes('trans') ||
      firstParts[0] === 'id') &&
    (firstParts[1].includes('item') ||
      firstParts[1].includes('product') ||
      firstParts[1].includes('sku'));

  if (looksLikePairHeader) {
    const grouped = new Map<string, string[]>();
    for (let i = 1; i < lines.length; i++) {
      const idx = lines[i].indexOf(',');
      if (idx === -1) continue;
      const basketId = lines[i].slice(0, idx).trim();
      const item = lines[i].slice(idx + 1).trim();
      if (!basketId || !item) continue;
      const existing = grouped.get(basketId);
      if (existing) existing.push(item);
      else grouped.set(basketId, [item]);
    }
    return { baskets: Array.from(grouped.values()), format: 'csv-pairs' };
  }

  const baskets = lines
    .map((line) =>
      line
        .split(/[;,|]/)
        .map((item) => item.trim())
        .filter((item) => item.length > 0)
    )
    .filter((basket) => basket.length > 0);

  return { baskets, format: 'basket-lines' };
}

export interface GenericRuleRow {
  antecedent_readable: string;
  consequent_readable: string;
  support: number;
  confidence: number;
  lift: number;
}

export function recommendFromRepoRules(
  selectedItems: string[],
  rules: GenericRuleRow[]
): RecommendationItem[] {
  if (selectedItems.length === 0) return [];
  const cartSet = new Set(selectedItems.map((s) => s.trim().toUpperCase()));
  const byCandidate = new Map<string, RecommendationItem>();

  for (const rule of rules) {
    const antParts = rule.antecedent_readable
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const consParts = rule.consequent_readable
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    if (antParts.length === 0 || consParts.length === 0) continue;

    // Antecedent must be fully satisfied by the active cart
    const antecedentMatched = antParts.every((a) => cartSet.has(a.toUpperCase()));
    if (!antecedentMatched) continue;

    for (const candidate of consParts) {
      if (cartSet.has(candidate.toUpperCase())) continue;
      const existing = byCandidate.get(candidate);
      if (!existing) {
        byCandidate.set(candidate, {
          item: candidate,
          bestLift: rule.lift,
          bestConfidence: rule.confidence,
          bestSupport: rule.support,
          matchedAntecedent: rule.antecedent_readable,
          ruleCount: 1,
        });
      } else {
        existing.ruleCount += 1;
        if (
          rule.lift > existing.bestLift ||
          (Math.abs(rule.lift - existing.bestLift) < 1e-9 &&
            rule.confidence > existing.bestConfidence)
        ) {
          existing.bestLift = rule.lift;
          existing.bestConfidence = rule.confidence;
          existing.bestSupport = rule.support;
          existing.matchedAntecedent = rule.antecedent_readable;
        }
      }
    }
  }

  return Array.from(byCandidate.values()).sort((a, b) => {
    if (Math.abs(b.bestLift - a.bestLift) > 1e-9) return b.bestLift - a.bestLift;
    return b.bestConfidence - a.bestConfidence;
  });
}

export interface RuleFilterOptions {
  search: string;
  minLift: number;
  minConfidence: number;
  sortBy: 'lift' | 'confidence' | 'support';
}

export function filterAndSortRepoRules<T extends GenericRuleRow>(
  rules: T[],
  options: RuleFilterOptions
): T[] {
  const q = options.search.trim().toLowerCase();
  const filtered = rules.filter((r) => {
    if (r.lift < options.minLift) return false;
    if (r.confidence < options.minConfidence) return false;
    if (!q) return true;
    return (
      r.antecedent_readable.toLowerCase().includes(q) ||
      r.consequent_readable.toLowerCase().includes(q)
    );
  });

  return filtered.sort((a, b) => {
    if (options.sortBy === 'confidence') {
      return b.confidence - a.confidence || b.lift - a.lift;
    }
    if (options.sortBy === 'support') {
      return b.support - a.support || b.lift - a.lift;
    }
    return b.lift - a.lift || b.confidence - a.confidence;
  });
}
