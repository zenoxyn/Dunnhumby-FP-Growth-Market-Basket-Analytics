export interface ScenarioRow {
  run_name: string;
  min_support: number;
  min_confidence: number;
  min_items_per_basket: number;
  num_partitions: number;
  repetition: number;
  note: string;
}

export interface TabelUtamaRow {
  run_name: string;
  status: string;
  min_support: number;
  support_count: number | null;
  min_confidence: number;
  min_items_per_basket: number;
  baskets_total: number | null;
  baskets_used: number | null;
  num_partitions: number;
  repetition: number;
  frequent_itemsets: number | null;
  association_rules: number | null;
  len_1: number | null;
  len_2: number | null;
  len_ge3: number | null;
  itemsets_source: string | null;
  notes: string | null;
}

export interface TabelKualitasRow {
  run_name: string;
  status: string;
  min_support: number;
  min_confidence: number;
  min_items_per_basket: number;
  association_rules: number | null;
  lift_min: number | null;
  lift_median: number | null;
  lift_max: number | null;
  confidence_median: number | null;
  lift_gt_1_count: number | null;
  lift_ge_2_count: number | null;
  rules_source: string | null;
}

export interface TabelWaktuRow {
  min_support: number;
  min_confidence: number;
  min_items_per_basket: number;
  num_partitions: number;
  status: string;
  n_runs_total: number;
  n_runs_success: number;
  n_runs_failed: number;
  run_names: string;
  prepare_median_seconds: number | null;
  fit_median_seconds: number | null;
  labeling_median_seconds: number | null;
  collect_rules_median_seconds: number | null;
  write_hdfs_median_seconds: number | null;
  total_median_seconds: number | null;
  wall_clock_median_seconds: number | null;
  wall_clock_min_seconds: number | null;
  wall_clock_max_seconds: number | null;
}

export interface TradeoffRow {
  min_support: number;
  itemsets_max: number;
  rules_max: number;
  lift_max: number;
  lift_med: number;
  wall_med: number;
}

export interface FruitBananaRow {
  antecedent_readable: string;
  consequent_readable: string;
  support: number;
  confidence: number;
  lift: number;
  support_count: number;
  min_support: number;
}

export interface RareStrongRuleRow {
  run_name: string;
  min_support: number;
  min_confidence: number;
  antecedent_ids: string;
  antecedent_readable: string;
  consequent_ids: string;
  consequent_readable: string;
  support: number;
  confidence: number;
  lift: number;
  support_count: number;
}

export interface Top20RuleRow {
  rank: number;
  run_name: string;
  antecedent_readable: string;
  consequent_readable: string;
  antecedent_ids: string;
  consequent_ids: string;
  support: number;
  confidence: number;
  lift: number;
}

export interface AssociationRuleRow {
  antecedent_ids: string;
  antecedent_readable: string;
  consequent_ids: string;
  consequent_readable: string;
  support: number;
  confidence: number;
  lift: number;
}

export interface FrequentItemsetRow {
  items_ids: string;
  items_readable: string;
  freq: number;
}

export interface RunSummary {
  run_name: string;
  parameters: {
    min_support: number;
    min_confidence: number;
    min_items_per_basket: number;
    num_partitions: number;
  };
  data: {
    baskets_total: number;
    baskets_used: number;
    frequent_itemsets: number;
    association_rules: number;
  };
  timing_seconds: {
    prepare: number;
    fit: number;
    labeling: number;
    collect_rules: number;
    write_hdfs: number;
    total: number;
  };
  paths: {
    baskets_input: string;
    itemsets_hdfs: string;
    rules_hdfs: string;
    csv_dir: string;
  };
}

export interface RunMeta {
  run_name: string;
  timestamp_utc: string;
  git_branch: string;
  spark_image_ref: string;
  hadoop_image_ref: string;
  status: string;
  exit_code: number;
  wall_clock_seconds: number;
  parameters: {
    min_support: number;
    min_confidence: number;
    min_items_per_basket: number;
    num_partitions: number;
    repetition: number;
  };
  stdout_tail: string | null;
  error_summary: string | null;
}

export interface ExperimentRunDetail {
  summary: RunSummary | null;
  meta: RunMeta | null;
  rules: AssociationRuleRow[];
  itemsets: FrequentItemsetRow[];
}

export interface RepoEnvironment {
  spark_version: string;
  scala_version: string;
  java_version_container: string;
  python_version_container: string;
  spark_image: string;
  hadoop_image: string;
  spark_master: string;
  n_baskets: number;
  n_baskets_by_min_items: Record<string, number>;
  n_runs_discovered: number;
  n_runs_success: number;
  n_runs_failed: number;
  local_csv_top_n: number;
}

export interface RepoExperimentsDataset {
  environment: RepoEnvironment;
  scenarios: ScenarioRow[];
  tabelUtama: TabelUtamaRow[];
  tabelKualitas: TabelKualitasRow[];
  tabelWaktu: TabelWaktuRow[];
  tradeoff: TradeoffRow[];
  fruitBananas: FruitBananaRow[];
  rareStrongRules: RareStrongRuleRow[];
  top20Rules: Top20RuleRow[];
  runs: Record<string, ExperimentRunDetail>;
}
