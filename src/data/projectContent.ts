export const REPO_URL = 'https://github.com/septian169/bigdata-market-basket-analysis';

export interface ShowcaseSectionMeta {
  id: string;
  number: string;
  shortLabel: string;
  title: string;
}

export const SHOWCASE_SECTIONS: ShowcaseSectionMeta[] = [
  { id: 'hero', number: '01', shortLabel: 'Hero', title: 'Project Introduction' },
  { id: 'overview', number: '02', shortLabel: 'Overview', title: 'Project Overview' },
  { id: 'dataset', number: '03', shortLabel: 'Dataset', title: 'Dataset Explorer' },
  { id: 'pipeline', number: '04', shortLabel: 'Pipeline', title: 'Interactive Data Pipeline' },
  { id: 'algorithm', number: '05', shortLabel: 'Algorithm', title: 'FP-Growth Explainer' },
  { id: 'analytics', number: '06', shortLabel: 'Analytics', title: 'Interactive Analytics' },
  { id: 'results', number: '07', shortLabel: 'Results', title: 'Result Explorer' },
  { id: 'insights', number: '08', shortLabel: 'Insights', title: 'Business Insights' },
  { id: 'deep-dive', number: '09', shortLabel: 'Deep Dive', title: 'Technical Deep Dive' },
  { id: 'conclusion', number: '10', shortLabel: 'Conclusion', title: 'Conclusion & Artifacts' },
];

export const DATASET_VERIFIED_METRICS = {
  datasetName: 'Dunnhumby — The Complete Journey',
  totalBaskets: 275889,
  multiItemBaskets: 215519,
  singleItemBaskets: 60370,
  singleItemPct: 21.88,
  uniqueProducts: 92015,
  households: 2500,
  medianItemsPerBasket: 5,
  unmatchedProducts: 0,
  emptyBaskets: 0,
};

export interface PipelineStageInfo {
  id: string;
  step: string;
  title: string;
  technology: string;
  summary: string;
  whyNecessary: string;
  technicalDecisions: string[];
  inputExample: string;
  outputExample: string;
  codeFile: string;
  codeSnippet: string;
}

export const PIPELINE_STAGES: PipelineStageInfo[] = [
  {
    id: 'acquisition',
    step: '01',
    title: 'Data Acquisition & Raw Storage',
    technology: 'Dunnhumby CSV · Local Volume Mount',
    summary:
      'Collects retail point-of-sale records from Dunnhumby — The Complete Journey (transaction_data.csv and product.csv). Raw CSVs are stored locally under data/raw/ and excluded from Git via .gitignore due to file size.',
    whyNecessary:
      'Establishes the immutable ground-truth transaction log and product taxonomy before any distributed ingestion or filtering occurs.',
    technicalDecisions: [
      'Both raw files are SHA-256 fingerprinted in experiment _meta.json logs to guarantee every run operates on identical source bytes.',
      'Raw files are mounted read-accessible inside /opt/project/data/raw inside the Docker Spark container.',
    ],
    inputExample: 'transaction_data.csv (household_key, BASKET_ID, DAY, PRODUCT_ID, QUANTITY, SALES_VALUE) + product.csv',
    outputExample: 'Verified SHA-256: 3A685C07...2B476 (transactions), 7ECBCEC4...DC949 (products)',
    codeFile: 'docker-compose.yml',
    codeSnippet: `spark:
  image: apache/spark:3.5.6
  container_name: bigdata-spark
  volumes:
    - ./data:/opt/project/data
    - ./scripts:/opt/project/scripts
    - ./results:/opt/project/results`,
  },
  {
    id: 'quality',
    step: '02',
    title: 'Data Quality Auditing',
    technology: 'PySpark DataFrame API · check_data_quality.py',
    summary:
      'Audits null columns, zero/negative QUANTITY rows (returns or coupon-only lines), duplicate (BASKET_ID, PRODUCT_ID) pairs, and referential integrity against product.csv.',
    whyNecessary:
      'Retail POS logs often include zero-quantity adjustments or repeated SKU scans within a single checkout basket, which violate FP-Growth set requirements.',
    technicalDecisions: [
      'Explicitly checks left_anti join on PRODUCT_ID to confirm 0 unmatched product IDs prior to modeling.',
      'Identifies zero-quantity transactions and duplicate basket-product rows so preprocessing rules are evidence-driven.',
    ],
    inputExample: 'Raw transaction_data DataFrame + product DataFrame',
    outputExample: 'Null counts per column · Zero-quantity audit · 0 unmatched PRODUCT_IDs',
    codeFile: 'scripts/check_data_quality.py',
    codeSnippet: `duplicate_pairs = (
    transactions
    .groupBy("BASKET_ID", "PRODUCT_ID")
    .count()
    .filter(col("count") > 1)
)
unmatched_products = (
    transactions.select("PRODUCT_ID").distinct()
    .join(products.select("PRODUCT_ID").distinct(), on="PRODUCT_ID", how="left_anti")
)`,
  },
  {
    id: 'cleaning',
    step: '03',
    title: 'Cleaning & Product Enrichment',
    technology: 'PySpark SQL · preprocess_data.py',
    summary:
      'Filters transactions strictly to positive purchases (QUANTITY > 0) and performs a left join with product.csv on PRODUCT_ID to attach COMMODITY_DESC and DEPARTMENT metadata.',
    whyNecessary:
      'Removes zero-quantity entries and ensures every numeric PRODUCT_ID resolves to human-readable retail product descriptions for downstream interpretation.',
    technicalDecisions: [
      'Raises an immediate ValueError if any joined row has null COMMODITY_DESC, enforcing strict catalog completeness.',
      'Retains SKU-level PRODUCT_ID granularity rather than rolling up to category, preserving exact item associations.',
    ],
    inputExample: 'Raw transactions (including QUANTITY <= 0) + product.csv',
    outputExample: 'cleaned_transactions (92,015 unique positive PRODUCT_IDs)',
    codeFile: 'scripts/preprocess_data.py',
    codeSnippet: `clean_transactions = transactions.filter(col("QUANTITY") > 0)
enriched = clean_transactions.join(products, on="PRODUCT_ID", how="left")
unmatched = enriched.filter(col("COMMODITY_DESC").isNull()).count()
if unmatched > 0:
    raise ValueError("Terdapat PRODUCT_ID yang tidak cocok.")`,
  },
  {
    id: 'transformation',
    step: '04',
    title: 'Transaction Basket Transformation',
    technology: 'PySpark groupBy + collect_set',
    summary:
      'Groups cleaned line items by (household_key, BASKET_ID, DAY) and aggregates unique string PRODUCT_IDs into an array column named items using collect_set.',
    whyNecessary:
      'Spark MLlib FPGrowth requires each row to be an array of distinct items without duplicates.',
    technicalDecisions: [
      'Uses collect_set (not collect_list) so buying 5 units of the same SKU counts as 1 item presence in that basket.',
      'Composite key (household_key, BASKET_ID, DAY) isolates each shopping trip cleanly; empty arrays are filtered out.',
    ],
    inputExample: '(household_key=19, BASKET_ID=2760128, PRODUCT_ID=1082185, QTY=2)',
    outputExample: 'items: ["1082185", "995242", "840361"] -> 275,889 total baskets (median 5 items)',
    codeFile: 'scripts/preprocess_data.py',
    codeSnippet: `basket_data = (
    cleaned_data
    .groupBy("household_key", "BASKET_ID", "DAY")
    .agg(collect_set(col("PRODUCT_ID").cast("string")).alias("items"))
    .filter(size(col("items")) > 0)
)`,
  },
  {
    id: 'hdfs',
    step: '05',
    title: 'Distributed Parquet Persistence on HDFS',
    technology: 'Apache Hadoop HDFS 3.4.3 · Parquet (8 partitions)',
    summary:
      'Writes both cleaned_transactions and basket_data as 8-partition Parquet datasets to Hadoop HDFS (namenode:9000) and validates schema, min/max/avg basket sizes, and 0 empty baskets.',
    whyNecessary:
      'Parquet columnar storage on HDFS decouples expensive CSV parsing/joins from iterative FP-Growth parameter experiments.',
    technicalDecisions: [
      'Coalesced into 8 partitions matching spark.sql.shuffle.partitions = 8 on the local Docker cluster.',
      'validate_preprocessed.py verifies exact row parity between distinct basket keys and Parquet records.',
    ],
    inputExample: 'In-memory Spark DataFrames (cleaned_data, basket_data)',
    outputExample: 'hdfs://namenode:9000/user/falah/processed/baskets (275,889 rows)',
    codeFile: 'scripts/preprocess_data.py',
    codeSnippet: `basket_data.coalesce(8).write \\
    .mode("overwrite") \\
    .parquet("hdfs://namenode:9000/user/falah/processed/baskets")`,
  },
  {
    id: 'mining',
    step: '06',
    title: 'FP-Growth Frequent Itemset & Rule Mining',
    technology: 'Apache Spark MLlib 3.5.6 · FPGrowth',
    summary:
      'Loads baskets from HDFS, optionally applies min_items_per_basket filtering (1 vs 2), caches baskets, fits Spark MLlib FPGrowth, maps numeric PRODUCT_IDs to readable names, and exports Parquet + Top-500 CSVs.',
    whyNecessary:
      'Discovers co-occurring product bundles and directional rules without Apriori candidate-set explosion.',
    technicalDecisions: [
      'FPGrowth.fit() executes lazily; full itemset extraction and rule generation materialize during labeling and collect_rules.',
      'Frozen script SHA-256 (913070F9...29E60) ensures parameter sweeps reflect parameter changes rather than code drift.',
    ],
    inputExample: 'HDFS baskets + (--min-support, --min-confidence, --min-items-per-basket)',
    outputExample: 'frequent_itemsets.csv, association_rules.csv, summary.json + HDFS Parquet',
    codeFile: 'scripts/fpgrowth_analysis.py',
    codeSnippet: `fp = FPGrowth(
    itemsCol="items",
    minSupport=args.min_support,
    minConfidence=args.min_confidence,
    numPartitions=args.num_partitions or None,
)
model = fp.fit(baskets)`,
  },
  {
    id: 'orchestration',
    step: '07',
    title: '24-Run Reproducibility Orchestrator',
    technology: 'Python Runner · fpgrowth_scenarios.csv',
    summary:
      'Executes 24 manifest-defined scenarios sequentially inside bigdata-spark via docker exec, capturing monotonic wall-clock durations, exit codes, stdout/stderr tails, and SHA-256 hashes in _meta.json.',
    whyNecessary:
      'Single ad-hoc runs cannot separate algorithmic scaling from JVM/Spark variance or capture memory failures cleanly.',
    technicalDecisions: [
      'Runs 3 repetitions on anchor grids to measure median and min-max wall-clock variance.',
      'Detects and preserves failure evidence (exit code 52 OOM at min_support = 0.001) without crashing the suite.',
    ],
    inputExample: 'experiments/fpgrowth_scenarios.csv (manifest of 25 scenarios; 24 executed)',
    outputExample: '23 success + 1 failed _meta.json logs with monotonic wall_clock_seconds',
    codeFile: 'scripts/run_fpgrowth_experiments.py',
    codeSnippet: `command = [
    "docker", "exec", "-w", "/opt/project", "bigdata-spark",
    "/opt/spark/bin/spark-submit", "--master", "local[*]",
    "/opt/project/scripts/fpgrowth_analysis.py",
    "--min-support", str(s.min_support), "--min-confidence", str(s.min_confidence),
]`,
  },
  {
    id: 'evaluation',
    step: '08',
    title: 'Aggregation, Sensitivity & Evaluation',
    technology: 'aggregate_fpgrowth_results.py · Jupyter Notebook',
    summary:
      'Consolidates all run artifacts into fase6_* evaluation tables (volume, quality, timing, tradeoff, fruit-to-bananas panel, rare strong rules) and verifies reproducibility via itemset hashes.',
    whyNecessary:
      'Transforms raw per-run CSVs into auditable scientific tables distinguishing statistically rare rules from high-support staples and quantifying single-item dilution.',
    technicalDecisions: [
      'Cross-verifies identical frequent itemsets across confidence levels using SHA-256 hashes (fase6_itemset_hash_per_support.csv).',
      'Evaluates sensitivity of filtering 60,370 single-item baskets (N = 275,889 -> 215,519).',
    ],
    inputExample: '26 results/fpgrowth/* folders (_meta.json, summary.json, CSVs)',
    outputExample: '14 summary CSV/JSON tables + 6 Matplotlib figures + LAPORAN_ANGGOTA4.md',
    codeFile: 'results/fpgrowth/_summary/environment.json',
    codeSnippet: `{
  "n_runs_discovered": 24,
  "n_runs_success": 23,
  "n_runs_failed": 1,
  "wall_clock_source": "_meta.json (runner monotonic time.monotonic)"
}`,
  },
];

export interface BusinessInsightCard {
  id: string;
  category: string;
  title: string;
  measuredFinding: string;
  evidenceRun: string;
  metricsLabel: string;
  proposedApplication: string;
  caveat: string;
}

export const BUSINESS_INSIGHTS: BusinessInsightCard[] = [
  {
    id: 'fruit-bananas',
    category: 'Cross-Category Produce Anchor',
    title: 'Fresh Fruit Co-Purchase Funnel Toward Bananas',
    measuredFinding:
      'Eight distinct fruit SKUs (Gala Apples, Navel Oranges, Yellow Peaches, White/Red Grapes, Cantaloupe, Strawberries, Granny Smith Apples) associate with 1082185 - BANANAS at 43.1% to 51.2% confidence and 3.99x to 4.75x lift across 697 to 2,347 baskets.',
    evidenceRun: 'exp_s0p0025_c0p20_r01 · fase6_panel_fruit_bananas.csv',
    metricsLabel: 'Conf 43.1%–51.2% · Lift 3.99x–4.75x',
    proposedApplication:
      'Place secondary banana impulse displays near seasonal berry, grape, and apple fixtures, and trigger digital cart reminders for bananas when shoppers add strawberries or gala apples.',
    caveat:
      'Association reflects co-occurrence in observed baskets; incremental basket lift should be tested via store A/B trials rather than assumed causal.',
  },
  {
    id: 'buns-pair',
    category: 'Meal-Occasion Bundling',
    title: 'Cookout Staple Pairing: Hamburger & Hot Dog Buns',
    measuredFinding:
      '826249 - HAMBURGER BUNS and 1098066 - HOT DOG BUNS form a strong bidirectional pair (support 0.560%, ~1,545 baskets) with 28.08% -> 30.69% confidence and 15.39x lift.',
    evidenceRun: 'exp_s0p0025_c0p20_r01 · exp_s0p005_c0p20_r01',
    metricsLabel: 'Supp 0.560% · Conf 30.7% · Lift 15.39x',
    proposedApplication:
      'Co-merchandise hamburger and hot dog buns together in seasonal grilling end-caps with dual-pack pricing promotions and cross-couponing.',
    caveat:
      'Likely driven by shared seasonal grilling events rather than direct product causation.',
  },
  {
    id: 'milk-upsell',
    category: 'Dairy Case Affinity',
    title: 'Chocolate Milk Shoppers Co-Purchasing White Fluid Milk',
    measuredFinding:
      '908531 - CHOCOLATE MILK predicts 995242 - FLUID MILK WHITE ONLY at 31.02% confidence and 6.83x lift (support 0.565%, ~1,558 baskets).',
    evidenceRun: 'exp_s0p0025_c0p20_r01',
    metricsLabel: 'Supp 0.565% · Conf 31.0% · Lift 6.83x',
    proposedApplication:
      'Position flavored milk facings directly adjacent to standard white fluid milk jugs to minimize search friction for family-basket shoppers.',
    caveat:
      'Note that FLUID MILK WHITE ONLY exists across multiple distinct Dunnhumby PRODUCT_IDs (e.g., 1029743, 995242, 1106523); SKU-level rules capture specific package/size affinities.',
  },
  {
    id: 'soft-drinks-caveat',
    category: 'Merchandising Governance & Filtering',
    title: 'High-Lift Packaging Variants Require Post-Mining Filtering',
    measuredFinding:
      'The single highest-lift rules in the dataset (34.05x lift, confidence 28.3%–31.2%, support 0.260%) link 8090537 and 8090521 — two SKU variants of SOFT DRINKS 12/18&15PK CAN CAR.',
    evidenceRun: 'exp_s0p0025_c0p20_r01 · top_rules.csv (Rank 1 & 2)',
    metricsLabel: 'Supp 0.260% · Conf 31.2% · Lift 34.05x',
    proposedApplication:
      'Apply commodity-code deduplication in production recommendation engines so high-lift same-category multipack variants are used for multi-flavor bundle discounts rather than naive cross-category upsells.',
    caveat:
      'Demonstrates why raw Lift rankings must always be audited with product taxonomy metadata before deployment.',
  },
];

export const TOP_BASELINE_PRODUCTS = [
  { id: '1082185', name: 'BANANAS', freq: 29757 },
  { id: '6534178', name: 'GASOLINE-REG UNLEADED', freq: 19820 },
  { id: '1029743', name: 'FLUID MILK WHITE ONLY (SKU A)', freq: 14405 },
  { id: '995242', name: 'FLUID MILK WHITE ONLY (SKU B)', freq: 12528 },
  { id: '1106523', name: 'FLUID MILK WHITE ONLY (SKU C)', freq: 9791 },
  { id: '981760', name: 'EGGS - X-LARGE', freq: 9119 },
  { id: '1133018', name: 'FLUID MILK WHITE ONLY (SKU D)', freq: 7305 },
  { id: '883404', name: 'MAINSTREAM WHITE BREAD (SKU A)', freq: 6897 },
  { id: '951590', name: 'MAINSTREAM WHITE BREAD (SKU B)', freq: 6125 },
  { id: '826249', name: 'HAMBURGER BUNS', freq: 5502 },
];

export const TEAM_CONTRIBUTORS = [
  { no: '01', name: 'Novanda', responsibility: 'Dataset Acquisition & Exploration' },
  { no: '02', name: 'Yudis', responsibility: 'Apache Hadoop & HDFS Storage Cluster' },
  { no: '03', name: 'Falah', responsibility: 'PySpark Preprocessing & Basket Parquet Pipeline' },
  { no: '04', name: 'Dhani', responsibility: 'FP-Growth & Spark MLlib Implementation' },
  { no: '05', name: 'Novanda', responsibility: '24-Run Experiment Suite & Statistical Evaluation' },
  { no: '06', name: 'Fiqih', responsibility: 'System Integration & Documentation' },
];
