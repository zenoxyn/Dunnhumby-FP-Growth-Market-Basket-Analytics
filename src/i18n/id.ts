import type { TranslationDictionary } from './types';

export const id: TranslationDictionary = {
  meta: {
    pageTitle: 'Analisis Keranjang Belanja Big Data — Pameran Riset FP-Growth',
  },
  nav: {
    brandFull: 'Market Basket Analysis',
    brandCompact: 'Market Basket',
    links: {
      overview: 'Ringkasan',
      dataset: 'Dataset',
      pipeline: 'Pipeline',
      analytics: 'Analitik',
      insights: 'Wawasan',
    },
    presentationMode: 'Mode Presentasi',
    exitPresenter: 'Keluar Presentasi',
    presentCompact: 'Presentasi',
    exitCompact: 'Keluar',
    openMenuAria: 'Buka menu navigasi',
    closeMenuAria: 'Tutup menu navigasi',
    primaryNavAria: 'Bagian utama',
    mobileNavAria: 'Navigasi bagian seluler',
    languageSwitcherAria: 'Pemilih bahasa',
    prevSlide: 'Sebelumnya',
    nextSlide: 'Berikutnya',
    jumpSlideAria: 'Lompat ke slide presentasi',
    exitPresenterAria: 'Keluar dari mode presentasi',
    presenterBarAria: 'Kontrol mode presentasi',
  },
  sections: [
    { id: 'hero', number: '01', shortLabel: 'Beranda', title: 'Pengantar Proyek' },
    { id: 'overview', number: '02', shortLabel: 'Ringkasan', title: 'Gambaran Proyek' },
    { id: 'dataset', number: '03', shortLabel: 'Dataset', title: 'Eksplorasi Dataset' },
    { id: 'pipeline', number: '04', shortLabel: 'Pipeline', title: 'Pipeline Data Interaktif' },
    { id: 'algorithm', number: '05', shortLabel: 'Algoritma', title: 'Penjelasan FP-Growth' },
    { id: 'analytics', number: '06', shortLabel: 'Analitik', title: 'Analitik Eksperimen' },
    { id: 'results', number: '07', shortLabel: 'Hasil', title: 'Penjelajah Hasil' },
    { id: 'insights', number: '08', shortLabel: 'Wawasan', title: 'Wawasan Bisnis' },
    { id: 'deep-dive', number: '09', shortLabel: 'Teknis', title: 'Pendalaman Teknis' },
    { id: 'conclusion', number: '10', shortLabel: 'Kesimpulan', title: 'Kesimpulan & Artefak' },
  ],
  hero: {
    eyebrow: '01 · Universitas Negeri Surabaya · Pameran Riset Big Data',
    title: 'Big Data Market Basket Analysis',
    descriptionPrefix: 'Menggali struktur pembelian bersama ritel pada',
    descriptionMiddle: 'keranjang pelanggan Dunnhumby dan',
    descriptionSuffix:
      'produk unik menggunakan Apache Spark MLlib FP-Growth terdistribusi, Hadoop HDFS, serta rangkaian evaluasi reproduktif 24 skenario.',
    ctaExplore: 'Jelajahi Analisis',
    ctaGitHub: 'Lihat Proyek di GitHub',
    networkTitle: 'Pratinjau Jaringan Asosiasi',
    networkSubtitle: 'Eksekusi: exp_s0p0025_c0p20_r01 · Arahkan kursor ke simpul',
    rulesCountSuffix: 'aturan',
    networkAriaLabel:
      'Jaringan asosiasi produk interaktif yang menampilkan keterkaitan Bananas, Milk, Buns, dan Soft Drinks',
    activeAssociationsSingular: '1 asosiasi aktif',
    activeAssociationsPlural: '{count} asosiasi aktif',
    nodeBasketSuffix: 'keranjang',
    nodeCoOccSuffix: 'kemunculan bersama',
    metrics: {
      basketsLabel: 'Total Keranjang Ritel',
      basketsSub: '2.500 rumah tangga · median 5 item',
      skusLabel: 'SKU Unik Terpetakan',
      skusSub: '0 PRODUCT_ID tidak cocok',
      runsLabel: 'Skenario Eksperimen Dijalankan',
      runsStatusNote: '(23 berhasil · 1 OOM)',
      runsSub: '+ 2 artefak baseline/referensi',
      rulesLabel: 'Puncak Aturan Terbentuk',
      rulesItemsetsNote: 'dari 411 itemset',
      rulesSub: 'Lift Maks 34,05x · Buah → Bananas 4,75x',
    },
  },
  overview: {
    eyebrow: '02 · Permasalahan & Ruang Lingkup Analitis',
    title: 'Mengungkap Pola Pembelian Bersama pada Transaksi Ritel Berkardinalitas Tinggi',
    leadParagraph:
      'Peritel grosir modern mencatat ratusan ribu keranjang kasir yang mencakup puluhan ribu SKU individu. Mengidentifikasi produk yang benar-benar dibeli bersamaan—bukan sekadar sering muncul secara terpisah—membutuhkan penambangan pola terdistribusi yang terukur disertai kalibrasi ambang batas yang ketat.',
    secondaryParagraphPrefix: 'Menggunakan',
    secondaryParagraphSuffix:
      ', proyek ini membangun pipeline Hadoop HDFS dan Apache Spark terkontainerisasi untuk mengubah log transaksi mentah menjadi keranjang terdeduplikasi serta mengevaluasi FP-Growth secara sistematis pada 24 skenario terkontrol.',
    pillars: [
      {
        index: '01. Tantangan Analitis',
        title: 'Keranjang Jarang & Kardinalitas SKU Tinggi',
        body: 'Dengan 92.015 SKU berbeda dan median 5 item per keranjang, kombinasi berpasangan membesar secara cepat sementara support tiap SKU tetap kecil—menyebabkan pengujian support tinggi (0,010) menghasilkan 0 aturan pada confidence 40%.',
      },
      {
        index: '02. Pilihan Algoritma',
        title: 'Keunggulan FP-Growth Dibanding Apriori',
        body: 'Apriori tradisional memindai dataset berulang kali untuk membangkitkan kandidat itemset. Spark MLlib FPGrowth memampatkan item sering ke dalam struktur FP-Tree dalam dua kali pemindaian lalu membagi penambangan kondisional ke partisi Spark.',
      },
      {
        index: '03. Ketelitian Metodologi',
        title: 'Uji Sensitivitas & Reproduksibilitas',
        body: 'Alih-alih memilih satu ambang batas secara subjektif, studi ini menyisir min_support (0,010 hingga 0,001), min_confidence (0,10 hingga 0,50), dan min_items_per_basket (1 vs 2) dengan 3 kali pengulangan.',
      },
      {
        index: '04. Luaran yang Diharapkan',
        title: 'Sinyal Ritel yang Dapat Ditindaklanjuti',
        body: 'Dievaluasi menggunakan Support, Confidence, dan Lift untuk menemukan afinitas lintas kategori (Buah Segar → Bananas, Roti Burger/Hot Dog, Susu Cokelat → Susu Putih) sekaligus menandai artefak varian kemasan.',
      },
    ],
  },
  dataset: {
    eyebrow: '03 · Eksplorasi Dataset',
    title: 'Profil Dataset Dunnhumby — The Complete Journey',
    subtitle:
      'Angka terverifikasi dari validate_preprocessed.py, environment.json, dan baseline/frequent_itemsets.csv. Berkas CSV mentah dikecualikan dari Git; seluruh statistik berasal langsung dari repositori.',
    integrityBadge: 'SKU Tak Cocok: 0 · Keranjang Kosong: 0',
    compositionTitle: 'Komposisi Struktur Keranjang (275.889 Keranjang Terdeduplikasi)',
    compositionSubtitle:
      'Keranjang berisi 1 item tidak dapat membentuk aturan asosiasi (butuh minimal 2 item), namun ikut memperkecil nilai support korpus penuh',
    multiItemLabel: 'Multi-item',
    singleItemLabel: 'Item tunggal',
    compositionAria: '78,12 persen keranjang multi-item dibandingkan 21,88 persen keranjang satu item',
    stats: {
      households: 'Jumlah Rumah Tangga',
      medianBasketSize: 'Median Ukuran Keranjang',
      medianBasketValue: '5 item',
      basketKey: 'Kunci Pengelompokan Keranjang',
      itemGranularity: 'Granularitas Item',
      itemGranularityValue: 'PRODUCT_ID tingkat SKU',
    },
    topProductsTitle: '10 SKU Paling Sering Muncul dalam Korpus',
    topProductsSubtitle: 'Hitungan keranjang terukur dari results/fpgrowth/baseline/frequent_itemsets.csv',
    schemaExampleTitle: 'Contoh Transformasi Transaksi ke Keranjang',
    schemaExampleSubtitle:
      'Contoh representatif sesuai logika preprocess_data.py (CSV mentah tidak disertakan di repositori)',
    tableHeaders: {
      productId: 'PRODUCT_ID',
      commodityDesc: 'COMMODITY_DESC',
      qty: 'QTY',
    },
    parquetOutputLabel: 'Keluaran Parquet (array items via collect_set):',
    cases: [
      {
        label: 'Kasus A',
        title: 'Contoh Keranjang A (Produk Segar Multi-Item)',
        rawRows: [
          { productId: '1082185', desc: 'BANANAS', qty: 1 },
          { productId: '1127831', desc: 'STRAWBERRIES', qty: 2 },
          { productId: '1127831', desc: 'STRAWBERRIES (pemindaian ganda)', qty: 1 },
        ],
        outputItems: ['1082185', '1127831'],
        note: 'collect_set menggabungkan pemindaian STRAWBERRIES yang berulang; QUANTITY > 0 dipertahankan sebagai himpunan unik.',
      },
      {
        label: 'Kasus B',
        title: 'Contoh Keranjang B (Pembelian BBM Tunggal)',
        rawRows: [{ productId: '6534178', desc: 'GASOLINE-REG UNLEADED', qty: 1 }],
        outputItems: ['6534178'],
        note: 'Tetap dihitung pada N=275.889 (min_items=1) sebagai penyebut support, lalu disaring saat min_items=2.',
      },
      {
        label: 'Kasus C',
        title: 'Contoh Keranjang C (Baris Kuantitas Nol)',
        rawRows: [
          { productId: '995242', desc: 'FLUID MILK WHITE ONLY', qty: 0 },
          { productId: '883404', desc: 'MAINSTREAM WHITE BREAD', qty: 1 },
        ],
        outputItems: ['883404'],
        note: 'Baris dengan QUANTITY == 0 dibuang pada tahap preprocess_data.py sebelum agregasi keranjang.',
      },
    ],
  },
  pipeline: {
    eyebrow: '04 · Pipeline Data Interaktif',
    title: 'Arsitektur Eksekusi Big Data Ujung ke Ujung',
    subtitle:
      'Pilih tahapan di bawah ini untuk memeriksa peran, implementasi PySpark/HDFS, serta skema masukan dan keluaran. Pipeline dijalankan secara luring pada klaster Docker Spark & Hadoop; tampilan ini menelusuri skrip serta keluaran terverifikasi.',
    workflowNote: 'Alur Kerja Luring Spark/HDFS 8 Tahap',
    tablistAria: 'Tahapan pipeline data',
    stagePrefix: 'Tahap',
    whatHappens: 'Proses yang Terjadi',
    whyNecessary: 'Mengapa Tahap Ini Diperlukan',
    technicalDecisions: 'Keputusan Teknis Utama',
    inputArtifact: 'Artefak Masukan',
    outputArtifact: 'Artefak Keluaran',
    repoSourceLabel: 'Sumber Repositori',
    stages: [
      {
        id: 'acquisition',
        step: '01',
        title: 'Akuisisi Data & Penyimpanan Mentah',
        technology: 'CSV Dunnhumby · Mount Volume Lokal',
        summary:
          'Mengumpulkan catatan titik penjualan ritel dari Dunnhumby — The Complete Journey (transaction_data.csv dan product.csv). Berkas CSV mentah disimpan lokal di data/raw/ dan dikecualikan dari Git melalui .gitignore.',
        whyNecessary:
          'Menetapkan catatan transaksi sumber kebenaran dan taksonomi produk sebelum proses ingesti terdistribusi dilakukan.',
        technicalDecisions: [
          'Kedua berkas mentah dicatat sidik jari SHA-256 di log _meta.json untuk menjamin konsistensi data antar eksekusi.',
          'Berkas mentah dipasang agar terbaca pada /opt/project/data/raw di dalam kontainer Docker Spark.',
        ],
        inputExample:
          'transaction_data.csv (household_key, BASKET_ID, DAY, PRODUCT_ID, QUANTITY, SALES_VALUE) + product.csv',
        outputExample:
          'SHA-256 Terverifikasi: 3A685C07...2B476 (transaksi), 7ECBCEC4...DC949 (produk)',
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
        title: 'Audit Kualitas Data',
        technology: 'PySpark DataFrame API · check_data_quality.py',
        summary:
          'Mengaudit nilai null, baris QUANTITY nol/negatif (retur atau kupon), pasangan duplikat (BASKET_ID, PRODUCT_ID), serta integritas referensi terhadap product.csv.',
        whyNecessary:
          'Log kasir sering mencatat penyesuaian kuantitas nol atau pemindaian SKU ganda dalam satu transaksi yang melanggar syarat himpunan unik FP-Growth.',
        technicalDecisions: [
          'Memeriksa left_anti join pada PRODUCT_ID secara eksplisit untuk memastikan 0 ID produk yang tidak cocok.',
          'Mengidentifikasi baris kuantitas nol dan duplikasi keranjang-produk agar aturan pembersihan berbasis bukti.',
        ],
        inputExample: 'DataFrame transaction_data mentah + DataFrame product',
        outputExample: 'Ringkasan null per kolom · Audit kuantitas nol · 0 PRODUCT_ID tak cocok',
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
        title: 'Pembersihan & Pengayaan Katalog',
        technology: 'PySpark SQL · preprocess_data.py',
        summary:
          'Menyaring transaksi hanya pada pembelian positif (QUANTITY > 0) dan menggabungkannya dengan product.csv pada PRODUCT_ID untuk menyematkan deskripsi COMMODITY_DESC dan DEPARTMENT.',
        whyNecessary:
          'Menghapus entri bernilai nol sekaligus memastikan setiap PRODUCT_ID numerik terhubung ke nama produk yang terbaca manusia.',
        technicalDecisions: [
          'Memicu ValueError seketika apabila ada baris hasil join yang memiliki COMMODITY_DESC null demi menjamin kelengkapan katalog.',
          'Mempertahankan granularitas PRODUCT_ID tingkat SKU guna menjaga ketepatan asosiasi produk.',
        ],
        inputExample: 'Transaksi mentah (termasuk QUANTITY <= 0) + product.csv',
        outputExample: 'cleaned_transactions (92.015 PRODUCT_ID positif unik)',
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
        title: 'Transformasi Keranjang Transaksi',
        technology: 'PySpark groupBy + collect_set',
        summary:
          'Mengelompokkan item bersih berdasarkan (household_key, BASKET_ID, DAY) dan menghimpun string PRODUCT_ID unik ke dalam kolom array bernama items menggunakan collect_set.',
        whyNecessary:
          'Algoritma FPGrowth pada Spark MLlib mewajibkan setiap baris direpresentasikan sebagai array item unik tanpa duplikasi.',
        technicalDecisions: [
          'Memilih collect_set (bukan collect_list) agar pembelian beberapa unit SKU yang sama dihitung sebagai 1 kemunculan item.',
          'Kunci komposit (household_key, BASKET_ID, DAY) memisahkan tiap perjalanan belanja secara rapi.',
        ],
        inputExample: '(household_key=19, BASKET_ID=2760128, PRODUCT_ID=1082185, QTY=2)',
        outputExample: 'items: ["1082185", "995242", "840361"] → 275.889 keranjang (median 5 item)',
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
        title: 'Penyimpanan Parquet Terdistribusi di HDFS',
        technology: 'Apache Hadoop HDFS 3.4.3 · Parquet (8 partisi)',
        summary:
          'Menulis cleaned_transactions dan basket_data dalam format Parquet berjumlah 8 partisi ke Hadoop HDFS (namenode:9000) serta memvalidasi skema dan jumlah keranjang.',
        whyNecessary:
          'Penyimpanan kolumnar Parquet di HDFS memisahkan proses penguraian CSV yang berat dari eksperimen parameter FP-Growth yang berulang.',
        technicalDecisions: [
          'Digabungkan menjadi 8 partisi agar selaras dengan spark.sql.shuffle.partitions = 8 pada klaster Docker lokal.',
          'validate_preprocessed.py memverifikasi kesamaan jumlah baris antara kunci keranjang unik dan berkas Parquet.',
        ],
        inputExample: 'Spark DataFrames di memori (cleaned_data, basket_data)',
        outputExample: 'hdfs://namenode:9000/user/falah/processed/baskets (275.889 baris)',
        codeFile: 'scripts/preprocess_data.py',
        codeSnippet: `basket_data.coalesce(8).write \\
    .mode("overwrite") \\
    .parquet("hdfs://namenode:9000/user/falah/processed/baskets")`,
      },
      {
        id: 'mining',
        step: '06',
        title: 'Penambangan Itemset & Aturan FP-Growth',
        technology: 'Apache Spark MLlib 3.5.6 · FPGrowth',
        summary:
          'Membaca keranjang dari HDFS, menerapkan penyaringan min_items_per_basket (1 vs 2) secara opsional, melakukan caching, melatih FPGrowth Spark MLlib, melabeli nama produk, dan mengekspor Parquet + CSV Top-500.',
        whyNecessary:
          'Menemukan paket produk yang muncul bersamaan serta aturan berarah tanpa ledakan kandidat ala Apriori.',
        technicalDecisions: [
          'FPGrowth.fit() dieksekusi secara lazy; ekstraksi itemset dan aturan penuh terwujud saat pelabelan dan collect_rules.',
          'Hash SHA-256 skrip dibekukan (913070F9...29E60) agar variasi hasil murni berasal dari perubahan parameter.',
        ],
        inputExample: 'Keranjang HDFS + (--min-support, --min-confidence, --min-items-per-basket)',
        outputExample: 'frequent_itemsets.csv, association_rules.csv, summary.json + Parquet HDFS',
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
        title: 'Orkestrator Reproduksibilitas 24 Eksekusi',
        technology: 'Runner Python · fpgrowth_scenarios.csv',
        summary:
          'Menjalankan 24 skenario secara berurutan di dalam bigdata-spark melalui docker exec, mencatat durasi wall-clock monotonik, kode keluar (exit code), serta log SHA-256 di _meta.json.',
        whyNecessary:
          'Satu eksekusi tunggal tidak cukup memisahkan penskalaan algoritmik dari variasi JVM/Spark atau menangkap batas memori secara sistematis.',
        technicalDecisions: [
          'Menjalankan 3 pengulangan pada titik jangkar untuk mengukur nilai tengah (median) dan rentang durasi eksekusi.',
          'Merekam kegagalan (exit code 52 OOM pada min_support = 0,001) secara utuh tanpa menghentikan sisa rangkaian uji.',
        ],
        inputExample: 'experiments/fpgrowth_scenarios.csv (manifes 25 skenario; 24 dieksekusi)',
        outputExample: '23 log berhasil + 1 gagal (_meta.json dengan wall_clock_seconds)',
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
        title: 'Agregasi, Sensitivitas & Evaluasi',
        technology: 'aggregate_fpgrowth_results.py · Notebook Jupyter',
        summary:
          'Mengonsolidasikan seluruh artefak ke tabel evaluasi fase6_* (volume, kualitas, waktu, tradeoff, panel buah-ke-pisang, aturan kuat langka) serta memverifikasi hash itemset.',
        whyNecessary:
          'Mengubah CSV mentah tiap eksekusi menjadi tabel ilmiah teraudit yang memisahkan aturan bermakna dari barang harian umum dan mengukur dampak keranjang tunggal.',
        technicalDecisions: [
          'Memverifikasi kesamaan frequent itemset lintas nilai confidence menggunakan hash SHA-256 (fase6_itemset_hash_per_support.csv).',
          'Mengukur sensitivitas penyaringan 60.370 keranjang satu item (N = 275.889 → 215.519).',
        ],
        inputExample: '26 folder results/fpgrowth/* (_meta.json, summary.json, CSV)',
        outputExample: '14 tabel ringkasan CSV/JSON + 6 grafik Matplotlib + LAPORAN_ANGGOTA4.md',
        codeFile: 'results/fpgrowth/_summary/environment.json',
        codeSnippet: `{
  "n_runs_discovered": 24,
  "n_runs_success": 23,
  "n_runs_failed": 1,
  "wall_clock_source": "_meta.json (runner monotonic time.monotonic)"
}`,
      },
    ],
  },
  algorithm: {
    eyebrow: '05 · Penjelasan Algoritma',
    title: 'Cara FP-Growth Menemukan Pola Sering Tanpa Ledakan Kandidat',
    subtitle:
      'Berbeda dari Apriori—yang membentuk jutaan pasangan kandidat dan memindai dataset berulang kali—FPGrowth Spark MLlib memampatkan transaksi menjadi struktur FP-Tree dalam dua kali pemindaian.',
    complexityNote: 'Keunggulan kompleksitas: 2 pemindaian dataset vs. k+1 pemindaian',
    metrics: [
      {
        badge: 'Metrik 01 · Support',
        formula: 'Support(A → B) = count(A ∪ B) / N',
        description:
          'Proporsi seluruh keranjang uji yang memuat A sekaligus B. Nilai min_support diterjemahkan menjadi minimal ⌈minSupport × N⌉ keranjang (misalnya 690 keranjang pada 0,0025).',
      },
      {
        badge: 'Metrik 02 · Confidence',
        formula: 'Confidence(A → B) = P(B | A) = count(A ∪ B) / count(A)',
        description:
          'Peluang bersyarat suatu keranjang berisi A juga membeli B. Confidence tinggi dapat menipu jika B sangat populer secara alami (seperti Bananas sebesar 10,79%).',
      },
      {
        badge: 'Metrik 03 · Lift',
        formula: 'Lift(A → B) = Confidence(A → B) / Support(B)',
        description:
          'Rasio kemunculan bersama teramati terhadap kondisi independen. Lift > 1,0 menunjukkan asosiasi positif; Lift = 1,0 berarti pembelian saling bebas.',
      },
    ],
    walkthroughTitle: 'Mekanisme FP-Tree Langkah demi Langkah',
    stepPrefix: 'Langkah',
    diagramTitle: 'Ilustrasi Berbagi Prefiks FP-Tree (Demo 15 Keranjang)',
    diagramAria:
      'Diagram berbagi prefiks FP-Tree konseptual yang menunjukkan cabang Root menuju Bananas, Milk, dan Buns',
    diagramFooter: 'Garis putus-putus = tautan simpul (node-link) penghubung item sejenis antar cabang',
    playgroundTitle: 'Simulasi Parameter Interaktif (Korpus Ajar 15 Keranjang)',
    playgroundSubtitle:
      'Simulasi FP-Growth TypeScript secara langsung pada 15 contoh keranjang kecil (terpisah dari eksekusi Spark 275 ribu keranjang)',
    rulesCountSuffix: 'aturan',
    minSupportLabel: 'min_support',
    minConfidenceLabel: 'min_confidence',
    basketsUnit: 'keranjang',
    frequentItemsetsLabel: 'Frequent Itemsets',
    rulesPassingLabel: 'Aturan Lolos Ambang',
    execLabel: 'Eksekusi',
    emptyStatePrefix: 'Tidak ada aturan memenuhi min_support =',
    emptyStateMiddle: 'dan min_confidence =',
    emptyStateSuffix: 'Turunkan salah satu penggeser untuk menampilkan pasangan.',
    tableHeaders: {
      rule: 'Antecedent → Consequent',
      supp: 'Supp',
      conf: 'Conf',
      lift: 'Lift',
    },
    steps: [
      {
        step: '01',
        title: 'Hitung & Saring Item Sering',
        desc: 'Pindai seluruh keranjang satu kali untuk menghitung frekuensi item. Buang item di bawah min_support × N, lalu urutkan item tersisa dari frekuensi tertinggi ke terendah.',
        example:
          'Demo Mini (15 keranjang, s=0,20 → min_count=3): BANANAS (9), MILK (8), STRAWBERRIES (4), EGGS (4), HAMBURGER BUNS (3), HOT DOG BUNS (3)',
      },
      {
        step: '02',
        title: 'Bangun FP-Tree Terkompresi',
        desc: 'Pindai keranjang kedua kalinya, urutkan item tiap keranjang sesuai urutan global, lalu masukkan ke pohon prefiks (FP-Tree). Awalan yang sama bergabung dan menambah penghitung simpul.',
        example:
          'Keranjang berawalan [BANANAS, MILK] berbagi jalur root → BANANAS → MILK yang sama tanpa menyimpan salinan berulang.',
      },
      {
        step: '03',
        title: 'Tambang Basis Pola Kondisional',
        desc: 'Telusuri header table dari bawah ke atas (item paling jarang). Kumpulkan jalur prefiks menuju item tersebut untuk menyusun FP-Tree kondisional dan mengekstrak itemset tanpa pembangkitan kandidat.',
        example:
          'Jalur menuju STRAWBERRIES → prefiks {BANANAS: 4} → menghasilkan pasangan sering {BANANAS, STRAWBERRIES} (frekuensi 4).',
      },
      {
        step: '04',
        title: 'Bentuk & Nilai Aturan Asosiasi',
        desc: 'Pecah tiap frequent itemset berukuran ≥ 2 menjadi Antecedent (A) → Consequent (B) dan pertahankan aturan yang memenuhi min_confidence, diurutkan menurut Lift.',
        example:
          'Untuk STRAWBERRIES → BANANAS: Support = 4/15 (26,7%), Confidence = 4/4 (100%), Lift = 1,00 / (9/15) = 1,67x.',
      },
    ],
  },
  analytics: {
    eyebrow: '06 · Analitik Eksperimen Interaktif',
    title: 'Trade-off Parameter Empiris & Kualitas Aturan',
    summaryBadge: '23 eksekusi berhasil · 1 gagal OOM pada s = 0,001',
    subtitle:
      'Setiap grafik di bawah diplot langsung dari keluaran fase6_tradeoff.csv, tabel_waktu.csv, dan association_rules.csv Spark MLlib.',
    tradeoffTitle: 'Ambang Support vs. Volume Pola',
    tradeoffSubtitle: 'Penurunan min_support dari 0,010 ke 0,0025 meluaskan itemset 8,2x & aturan 13,5x',
    legendItemsets: 'Itemset',
    legendRules: 'Aturan',
    tradeoffAria: 'Grafik jumlah frequent itemset dan aturan asosiasi lintas nilai min_support',
    tradeoffHoverPrompt: 'Arahkan ke titik grafik untuk membandingkan rezim support',
    tradeoffOomNote: 's=0,001 terhenti (Exit 52 OOM)',
    medUnit: 'd median',
    wallUnit: 'Wall',
    scatterTitle: 'Sebaran Confidence vs. Lift (Klik Titik Mana Saja)',
    scatterSubtitlePrefix: 'Ukuran titik mewakili Support ·',
    scatterSubtitleSuffix: 'aturan pada eksekusi',
    scatterSelectAria: 'Pilih skenario eksperimen grafik sebar',
    scatterAria: 'Grafik sebar aturan asosiasi menampilkan confidence di sumbu x dan lift di sumbu y',
    scatterXAxis: 'Confidence (%)',
    scatterEmptyPrompt: 'Klik lingkaran mana saja untuk memeriksa Support, Confidence, dan Lift.',
    scatterOptions: [
      { value: 'exp_s0p0025_c0p20_r01', label: 's=0.0025, c=0.20 (54)' },
      { value: 'sens_s0p005_c0p20_min2_r01', label: 'min2, s=0.005, c=0.20 (30)' },
      { value: 'exp_s0p005_c0p20_r01', label: 's=0.005, c=0.20 (22)' },
      { value: 'exp_s0p0025_c0p40_r01', label: 's=0.0025, c=0.40 (8)' },
    ],
    sensitivityTitle: 'Sensitivitas Pengenceran Item Tunggal (min_items = 1 vs. 2)',
    sensitivitySubtitle:
      'Penghapusan 60.370 keranjang satu item menyusutkan N dari 275.889 menjadi 215.519 (s=0,005, c=0,20)',
    sensitivityHeaders: {
      setting: 'Konfigurasi',
      baskets: 'Keranjang (N)',
      itemsets: 'Itemset',
      rules: 'Aturan',
      maxLift: 'Lift Maks',
    },
    minItems1Label: 'min_items = 1 (Korpus Penuh)',
    minItems2Label: 'min_items = 2 (Hanya Multi-Item)',
    fruitHighlightTitle: 'Afinitas Teratas Buah → Bananas (Confidence 43,1%–51,2%)',
    timingTitle: 'Rincian Median Wall-Clock & Eksekusi Lazy Spark',
    timingSubtitle:
      'Spark FPGrowth.fit() memakan ~4 detik; ekstraksi pohon penuh berjalan saat Labeling & Collect Rules',
    legendPrep: 'Persiapan',
    legendFit: 'Fit',
    legendLabelRules: 'Label+Aturan',
    tooltipPrep: 'Persiapan',
    tooltipFit: 'Fit',
    tooltipLazy: 'Pelabelan + Aturan',
  },
  results: {
    eyebrow: '07 · Penjelajah Hasil',
    title: 'Periksa Artefak Keluaran Spark Terverifikasi',
    subtitle:
      'Setiap eksekusi sukses menghasilkan ≤ 411 itemset dan ≤ 54 aturan—sepenuhnya di bawah batas 500 baris CSV lokal, sehingga 100% aturan dan itemset termuat utuh di sini.',
    exportCsv: 'Unduh CSV Eksekusi Aktif',
    activeRunLabel: 'Eksekusi Aktif:',
    runFailedLabel: 'GAGAL (OOM)',
    rulesUnit: 'aturan',
    metaStats: {
      baskets: 'Keranjang',
      itemsets: 'Itemset',
      rules: 'Aturan',
      wall: 'Durasi',
    },
    presetLabels: {
      exp_s0p0025_c0p20_r01: 's=0.0025, c=0.20 (54 aturan)',
      sens_s0p005_c0p20_min2_r01: 'min2, s=0.005, c=0.20 (30 aturan)',
      exp_s0p005_c0p20_r01: 's=0.005, c=0.20 (22 aturan)',
      exp_s0p0025_c0p40_r01: 's=0.0025, c=0.40 (8 aturan)',
      exp_repro_s0p010_c0p20_r01: 's=0.010, c=0.20 (2 aturan)',
      exp_repro_s0p010_c0p40_r01: 'Baseline s=0.010, c=0.40 (0 aturan)',
      exp_s0p001_c0p20_r01: 's=0.001 Gagal OOM',
    },
    oomAlertTitlePrefix: 'Kegagalan Out-of-Memory Spark Executor (Exit Code',
    oomAlertBodyPrefix: 'Pada min_support = 0,001 (~276 keranjang dari 92.015 SKU), Spark terhenti setelah',
    oomAlertBodyMiddle: 'di dalam ExternalAppendOnlyMap / SizeTracker',
    oomAlertBodySuffix: 'pada batas heap executor 1.024 MiB.',
    tablistAria: 'Tampilan artefak hasil',
    tabs: {
      rules: 'Aturan Asosiasi',
      itemsets: 'Frequent Itemsets',
      matrix: 'Matriks 24 Eksekusi',
    },
    searchAria: 'Saring aturan berdasarkan nama produk',
    searchPlaceholder: 'Cari produk (mis. BANANAS)...',
    liftFilterAria: 'Saring aturan berdasarkan nilai lift minimum',
    sortAria: 'Urutkan aturan asosiasi',
    sortOptions: {
      lift: 'Urut: Lift',
      confidence: 'Urut: Confidence',
      support: 'Urut: Support',
    },
    emptyStates: {
      failed: 'Tidak ada aturan terbentuk (eksekusi berhenti akibat Spark OOM)',
      zeroRules: '0 aturan asosiasi memenuhi ambang confidence pada eksekusi ini',
      noFilterMatch: 'Tidak ada aturan yang cocok dengan pencarian atau batas Lift aktif',
      hint: 'Pada min_support=0,010, dua pasangan susu–pisang memuncak di ~23,9% confidence, sehingga min_confidence=0,40 menghasilkan 0 aturan.',
    },
    rulesHeaders: {
      antecedent: 'Antecedent',
      consequent: 'Consequent',
      support: 'Support',
      confidence: 'Confidence',
      lift: 'Lift',
    },
    breakdown: {
      kicker: 'Rincian Aturan Terpilih',
      title: 'Interpretasi Praktis',
      closeAria: 'Tutup rincian aturan',
      ifBuys: 'Jika Pelanggan Membeli (Antecedent):',
      thenAlsoBuys: 'Maka Turut Membeli (Consequent):',
      support: 'Support',
      confidence: 'Confidence',
      lift: 'Lift',
      sentencePart1: 'Dalam',
      sentencePart2: 'keranjang yang berisi',
      sentencePart3: ', pelanggan juga membeli',
      sentencePart4: '— terjadi',
      basketsApproxPrefix: 'lebih sering daripada probabilitas independen (~',
      basketsApproxSuffix: 'keranjang).',
    },
    itemsetsHeaders: {
      productIds: 'ID Produk',
      description: 'Deskripsi Itemset',
      size: 'Ukuran',
      basketCount: 'Jumlah Keranjang',
    },
    matrixHeaders: {
      runName: 'Nama Eksekusi',
      status: 'Status',
      minSupp: 'min_supp',
      minConf: 'min_conf',
      minItems: 'min_items',
      itemsets: 'Itemset',
      rules: 'Aturan',
    },
    statusSuccess: 'Berhasil',
    statusFailed: 'Gagal (OOM)',
  },
  insights: {
    eyebrow: '08 · Wawasan Bisnis',
    title: 'Menerjemahkan Kemunculan Bersama Terukur Menjadi Strategi Ritel',
    subtitle:
      'Setiap rekomendasi memisahkan temuan terukur dari repositori secara tegas terhadap usulan penerapan ritel—tanpa mengklaim hubungan sebab-akibat hanya dari nilai Lift observasional.',
    disclaimer: 'Korelasi ≠ Kausalitas · Temuan Deskriptif',
    measuredFindingLabel: 'Temuan Terukur',
    proposedApplicationLabel: 'Usulan Penerapan (Penataan / Paket / Persediaan)',
    analyticalNoteLabel: 'Catatan Analitis:',
    cards: [
      {
        id: 'fruit-bananas',
        category: 'Jangkar Produk Segar Lintas Kategori',
        title: 'Corong Pembelian Buah Segar Menuju Bananas',
        measuredFinding:
          'Delapan SKU buah berbeda (Apel Gala, Jeruk Navel, Persik Kuning, Anggur Putih/Merah, Blewah, Stroberi, Apel Granny Smith) berasosiasi dengan 1082185 - BANANAS pada confidence 43,1%–51,2% dan lift 3,99x–4,75x di 697 hingga 2.347 keranjang.',
        evidenceRun: 'exp_s0p0025_c0p20_r01 · fase6_panel_fruit_bananas.csv',
        metricsLabel: 'Conf 43,1%–51,2% · Lift 3,99x–4,75x',
        proposedApplication:
          'Tempatkan rak display pisang sekunder di dekat area buah musiman (beri, anggur, apel), serta aktifkan pengingat keranjang digital untuk pisang saat pelanggan memilih stroberi atau apel gala.',
        caveat:
          'Asosiasi mencerminkan kemunculan bersama pada keranjang teramati; dampak peningkatan penjualan tetap perlu diuji melalui eksperimen A/B toko.',
      },
      {
        id: 'buns-pair',
        category: 'Bundling Kebutuhan Hidangan',
        title: 'Pasangan Sajian Panggangan: Roti Burger & Roti Hot Dog',
        measuredFinding:
          '826249 - HAMBURGER BUNS dan 1098066 - HOT DOG BUNS membentuk pasangan dua arah yang kuat (support 0,560%, ~1.545 keranjang) dengan confidence 28,08% → 30,69% dan lift 15,39x.',
        evidenceRun: 'exp_s0p0025_c0p20_r01 · exp_s0p005_c0p20_r01',
        metricsLabel: 'Supp 0,560% · Conf 30,7% · Lift 15,39x',
        proposedApplication:
          'Tata roti burger dan roti hot dog berdampingan di lorong promosi acara memanggang musiman dengan paket promo ganda dan kupon silang.',
        caveat:
          'Kemungkinan dipicu oleh momen belanja acara panggangan bersama, bukan ketergantungan produk secara langsung.',
      },
      {
        id: 'milk-upsell',
        category: 'Afinitas Rak Produk Susu',
        title: 'Pembeli Susu Cokelat Turut Membeli Susu Putih Cair',
        measuredFinding:
          '908531 - CHOCOLATE MILK memprediksi 995242 - FLUID MILK WHITE ONLY dengan confidence 31,02% dan lift 6,83x (support 0,565%, ~1.558 keranjang).',
        evidenceRun: 'exp_s0p0025_c0p20_r01',
        metricsLabel: 'Supp 0,565% · Conf 31,0% · Lift 6,83x',
        proposedApplication:
          'Letakkan jajaran susu rasa cokelat bersebelahan langsung dengan galon susu putih reguler untuk memangkas waktu pencarian bagi keranjang belanja keluarga.',
        caveat:
          'FLUID MILK WHITE ONLY tercatat pada beberapa PRODUCT_ID Dunnhumby terpisah (mis. 1029743, 995242, 1106523); aturan tingkat SKU menangkap afinitas kemasan spesifik.',
      },
      {
        id: 'soft-drinks-caveat',
        category: 'Tata Kelola & Penyaringan Merchandising',
        title: 'Varian Kemasan Ber-Lift Tinggi Perlu Penyaringan Pasca-Penambangan',
        measuredFinding:
          'Aturan dengan lift tertinggi pada dataset (lift 34,05x, confidence 28,3%–31,2%, support 0,260%) menghubungkan 8090537 dan 8090521 — dua varian SKU dari kategori SOFT DRINKS 12/18&15PK CAN CAR.',
        evidenceRun: 'exp_s0p0025_c0p20_r01 · top_rules.csv (Peringkat 1 & 2)',
        metricsLabel: 'Supp 0,260% · Conf 31,2% · Lift 34,05x',
        proposedApplication:
          'Terapkan deduplikasi kode komoditas pada sistem rekomendasi produksi agar pasangan varian multi-kemasan diarahkan ke diskon bundel multi-rasa, bukan dianggap rekomendasi lintas kategori.',
        caveat:
          'Menunjukkan pentingnya meninjau peringkat Lift bersama metadata taksonomi produk sebelum diterapkan ke mesin rekomendasi.',
      },
    ],
    simulatorTitle: 'Simulator Rekomendasi Keranjang Interaktif (Aturan Nyata Dunnhumby)',
    simulatorSubtitlePrefix:
      'Pilih atau hapus produk dalam keranjang simulasi untuk melihat rekomendasi yang terpicu dari',
    simulatorSubtitleSuffix: '',
    recommendationsTitlePrefix: 'Rekomendasi Cross-Sell Terpicu',
    sortedByLift: 'Diurutkan berdasar Lift',
    emptyCartPrompt:
      'Pilih minimal satu produk di sisi kiri untuk meninjau rekomendasi asosiasi.',
    antecedentLabel: 'Antecedent:',
    liftSuffix: 'lift',
    confSuffix: 'conf',
  },
  deepDive: {
    eyebrow: '09 · Pendalaman Teknis',
    title: 'Topologi Klaster, Implementasi Kode & Batasan Teknis',
    subtitle:
      'Metadata runtime terverifikasi dari environment.json, logika transformasi PySpark aktual, dan batasan rekayasa yang terdokumentasi selama eksperimen.',
    verifiedBadge: 'Hash SHA-256 runner terverifikasi di 24 eksekusi',
    runtimeCardTitle: 'Runtime Komputasi',
    storageCardTitle: 'Penyimpanan & Artefak',
    gridCardTitle: 'Konfigurasi Grid Eksperimen',
    specs: {
      sparkImage: 'Citra Spark',
      sparkScala: 'Spark / Scala',
      javaPython: 'Java / Python',
      sparkMaster: 'Master Spark',
      hdfsImage: 'Citra HDFS',
      namenodeUri: 'URI Namenode',
      processedFormat: 'Format Olahan',
      processedFormatValue: 'Parquet (8 partisi)',
      localCsvCap: 'Batas CSV Lokal Top-N',
      rowsPerFile: 'baris / berkas',
      minSupportSweep: 'Rentang min_support',
      minConfidenceSweep: 'Rentang min_confidence',
      minItemsFilter: 'Filter min_items',
      suiteRuns: 'Eksekusi Suite',
      okLabel: 'berhasil',
      failedLabel: 'gagal',
    },
    codeTabsAria: 'Tab inspeksi kode sumber',
    snippetTitles: {
      preprocess: 'Penyaringan Kuantitas Positif & Deduplikasi Himpunan Keranjang',
      fpgrowth: 'FP-Growth Spark MLlib & Batas Eksekusi Lazy',
      docker: 'Topologi Eksekusi HDFS + Spark Terkontainerisasi',
    },
    limitationsTitle: 'Keterbatasan Teknis Terdokumentasi & Arah Pengembangan',
    improvementPathLabel: 'Rencana Perbaikan:',
    toggleDetailShow: 'Buka catatan teknis',
    toggleDetailHide: 'Tutup catatan teknis',
    limitations: [
      {
        id: 'oom',
        limitation: 'Batas Memori pada Support Rendah (min_support = 0,001)',
        detail:
          'Menjalankan 275.889 keranjang melintasi 92.015 SKU pada min_support=0,001 (~276 keranjang) menghabiskan heap executor Spark 1.024 MiB di ExternalAppendOnlyMap / SizeTracker dan terhenti pada detik 70,15 dengan Exit Code 52.',
        improvement:
          'Naikkan spark.executor.memory / spark.driver.memory (2–4 GiB), tambah numPartitions di atas 8, atau uji pengelompokan hierarki COMMODITY_DESC.',
      },
      {
        id: 'lazy',
        limitation: 'Lazy Evaluation Spark Menggeser Waktu dari fit()',
        detail:
          'FPGrowth.fit() tercatat konstan 3,9–4,9 detik karena Spark menunda komputasi sampai aksi hilir (.count(), penulisan Parquet, toPandas()). Beban penambangan sesungguhnya muncul di tahap labeling (median hingga 9,25 detik) dan collect_rules (median hingga 5,89 detik).',
        improvement:
          'Gunakan wall_clock_seconds ujung ke ujung (tercatat pada _meta.json) alih-alih durasi fit() semata dalam perencanaan kapasitas.',
      },
      {
        id: 'dilution',
        limitation: 'Consequent Item Tunggal & Pengenceran 21,88% Keranjang',
        detail:
          'Spark MLlib FPGrowth hanya membentuk consequent beranggotakan 1 item, dan 60.370 keranjang (21,88%) hanya berisi 1 SKU—mengencerkan nilai support pasangan pada korpus penuh.',
        improvement:
          'Sajikan pelaporan dua mode (min_items=1 untuk baseline toko vs min_items=2 untuk propensi cross-sell) serta analisis tingkat kategori.',
      },
      {
        id: 'local',
        limitation: 'Eksekusi Docker Node Tunggal (local[*]) & Artefak Kemasan',
        detail:
          'Seluruh tolok ukur berjalan di satu kontainer Spark local[*], sehingga waktu eksekusi tidak diskalakan secara linear ke klaster multi-node YARN/Kubernetes. Pasangan SKU satu komoditas (Soft Drinks lift 34,05x) juga mendominasi daftar Lift tertinggi.',
        improvement:
          'Lakukan benchmark terdistribusi pada klaster multi-worker serta tambahkan filter kategori pasca-penambangan untuk memisahkan varian rasa/ukuran.',
      },
    ],
  },
  conclusion: {
    eyebrow: '10 · Kesimpulan Akhir & Artefak Repositori',
    title: 'Dari Log Transaksi Mentah Menjadi Bukti Big Data Teraudit',
    paragraph1Part1:
      'Proyek ini mendemonstrasikan alur kerja Market Basket Analysis terdistribusi secara menyeluruh terhadap',
    paragraph1Part2:
      'keranjang ritel Dunnhumby menggunakan Hadoop HDFS dan Apache Spark MLlib FP-Growth. Melalui penyapuan parameter sistematis ketimbang satu pengujian tunggal, analisis membuktikan bahwa',
    paragraph1Part3:
      'merupakan penentu utama jumlah aturan pada data berkardinalitas tinggi, mengukur pengenceran keranjang tunggal (+36,4% aturan saat menyaring',
    paragraph1Part4:
      '), serta mengungkap klaster pembelian utama seperti Buah Segar → Bananas dan Roti Burger/Hot Dog.',
    paragraph2:
      'Pengembangan selanjutnya dapat memperbesar memori executor melampaui batas 1.024 MiB untuk mengeksplorasi support lebih rendah, menguji hierarki kategori produk, dan memvalidasi paket promosi di toko melalui eksperimen terkontrol.',
    openGitHub: 'Buka Repositori GitHub',
    backToTop: 'Kembali ke Atas',
    artifactsTitle: 'Artefak Repositori Terverifikasi',
    teamTitle: 'Tim Proyek · Universitas Negeri Surabaya',
    artifacts: [
      {
        path: 'scripts/preprocess_data.py',
        role: 'ETL PySpark: filter QUANTITY > 0, validasi join produk, penulisan Parquet keranjang via collect_set',
      },
      {
        path: 'scripts/fpgrowth_analysis.py',
        role: 'Eksekusi inti FPGrowth Spark MLlib, pelabelan SKU terbaca, serta ekspor Parquet HDFS + CSV',
      },
      {
        path: 'scripts/run_fpgrowth_experiments.py',
        role: 'Orkestrator Docker Spark berurutan yang merekam durasi wall-clock _meta.json & exit code',
      },
      {
        path: 'notebooks/04_eksperimen_evaluasi_fpgrowth.ipynb',
        role: 'Pembuatan grafik eksploratif, kurva tradeoff, uji sensitivitas, dan tabel evaluasi akhir',
      },
      {
        path: 'docs/LAPORAN_ANGGOTA4.md',
        role: 'Laporan eksperimen formal mencakup 24 skenario, diagnosis OOM, dan interpretasi semantik',
      },
      {
        path: 'results/fpgrowth/_summary/',
        role: 'Konsolidasi CSV evaluasi fase6_*, environment.json, dan 26 artefak eksekusi di repositori',
      },
    ],
    team: [
      { no: '01', name: 'Novanda', responsibility: 'Akuisisi & Eksplorasi Dataset' },
      { no: '02', name: 'Yudis', responsibility: 'Klaster Penyimpanan Apache Hadoop & HDFS' },
      { no: '03', name: 'Falah', responsibility: 'Prapemrosesan PySpark & Pipeline Parquet Keranjang' },
      { no: '04', name: 'Dhani', responsibility: 'Implementasi FP-Growth & Spark MLlib' },
      { no: '05', name: 'Novanda', responsibility: 'Suite Eksperimen 24 Skenario & Evaluasi Statistik' },
      { no: '06', name: 'Fiqih', responsibility: 'Integrasi Sistem & Dokumentasi' },
    ],
    footerLeft:
      'Sumber Kebenaran: github.com/septian169/bigdata-market-basket-analysis · Dunnhumby The Complete Journey',
    footerRight: 'Spark 3.5.6 · HDFS 3.4.3 · Suite Reproduksibilitas 24 Eksekusi',
  },
};
