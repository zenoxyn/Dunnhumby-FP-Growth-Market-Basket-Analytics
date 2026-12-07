export type Language = 'en' | 'id';

export interface PipelineStageLocalized {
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

export interface BusinessInsightLocalized {
  id: string;
  category: string;
  title: string;
  measuredFinding: string;
  evidenceRun: string;
  metricsLabel: string;
  proposedApplication: string;
  caveat: string;
}

export interface DatasetCaseLocalized {
  label: string;
  title: string;
  rawRows: Array<{
    productId: string;
    desc: string;
    qty: number;
  }>;
  outputItems: string[];
  note: string;
}

export interface TranslationDictionary {
  meta: {
    pageTitle: string;
  };
  nav: {
    brandFull: string;
    brandCompact: string;
    links: {
      overview: string;
      dataset: string;
      pipeline: string;
      analytics: string;
      insights: string;
    };
    presentationMode: string;
    exitPresenter: string;
    presentCompact: string;
    exitCompact: string;
    openMenuAria: string;
    closeMenuAria: string;
    primaryNavAria: string;
    mobileNavAria: string;
    languageSwitcherAria: string;
    prevSlide: string;
    nextSlide: string;
    jumpSlideAria: string;
    exitPresenterAria: string;
    presenterBarAria: string;
  };
  sections: Array<{
    id: string;
    number: string;
    shortLabel: string;
    title: string;
  }>;
  hero: {
    eyebrow: string;
    title: string;
    descriptionPrefix: string;
    descriptionMiddle: string;
    descriptionSuffix: string;
    ctaExplore: string;
    ctaGitHub: string;
    networkTitle: string;
    networkSubtitle: string;
    rulesCountSuffix: string;
    networkAriaLabel: string;
    activeAssociationsSingular: string;
    activeAssociationsPlural: string;
    nodeBasketSuffix: string;
    nodeCoOccSuffix: string;
    metrics: {
      basketsLabel: string;
      basketsSub: string;
      skusLabel: string;
      skusSub: string;
      runsLabel: string;
      runsStatusNote: string;
      runsSub: string;
      rulesLabel: string;
      rulesItemsetsNote: string;
      rulesSub: string;
    };
  };
  overview: {
    eyebrow: string;
    title: string;
    leadParagraph: string;
    secondaryParagraphPrefix: string;
    secondaryParagraphSuffix: string;
    pillars: Array<{
      index: string;
      title: string;
      body: string;
    }>;
  };
  dataset: {
    eyebrow: string;
    title: string;
    subtitle: string;
    integrityBadge: string;
    compositionTitle: string;
    compositionSubtitle: string;
    multiItemLabel: string;
    singleItemLabel: string;
    compositionAria: string;
    stats: {
      households: string;
      medianBasketSize: string;
      medianBasketValue: string;
      basketKey: string;
      itemGranularity: string;
      itemGranularityValue: string;
    };
    topProductsTitle: string;
    topProductsSubtitle: string;
    schemaExampleTitle: string;
    schemaExampleSubtitle: string;
    tableHeaders: {
      productId: string;
      commodityDesc: string;
      qty: string;
    };
    parquetOutputLabel: string;
    cases: DatasetCaseLocalized[];
  };
  pipeline: {
    eyebrow: string;
    title: string;
    subtitle: string;
    workflowNote: string;
    tablistAria: string;
    stagePrefix: string;
    whatHappens: string;
    whyNecessary: string;
    technicalDecisions: string;
    inputArtifact: string;
    outputArtifact: string;
    repoSourceLabel: string;
    stages: PipelineStageLocalized[];
  };
  algorithm: {
    eyebrow: string;
    title: string;
    subtitle: string;
    complexityNote: string;
    metrics: Array<{
      badge: string;
      formula: string;
      description: string;
    }>;
    walkthroughTitle: string;
    stepPrefix: string;
    diagramTitle: string;
    diagramAria: string;
    diagramFooter: string;
    playgroundTitle: string;
    playgroundSubtitle: string;
    rulesCountSuffix: string;
    minSupportLabel: string;
    minConfidenceLabel: string;
    basketsUnit: string;
    frequentItemsetsLabel: string;
    rulesPassingLabel: string;
    execLabel: string;
    emptyStatePrefix: string;
    emptyStateMiddle: string;
    emptyStateSuffix: string;
    tableHeaders: {
      rule: string;
      supp: string;
      conf: string;
      lift: string;
    };
    steps: Array<{
      step: string;
      title: string;
      desc: string;
      example: string;
    }>;
  };
  analytics: {
    eyebrow: string;
    title: string;
    subtitle: string;
    summaryBadge: string;
    tradeoffTitle: string;
    tradeoffSubtitle: string;
    legendItemsets: string;
    legendRules: string;
    tradeoffAria: string;
    tradeoffHoverPrompt: string;
    tradeoffOomNote: string;
    medUnit: string;
    wallUnit: string;
    scatterTitle: string;
    scatterSubtitlePrefix: string;
    scatterSubtitleSuffix: string;
    scatterSelectAria: string;
    scatterAria: string;
    scatterXAxis: string;
    scatterEmptyPrompt: string;
    scatterOptions: Array<{
      value: string;
      label: string;
    }>;
    sensitivityTitle: string;
    sensitivitySubtitle: string;
    sensitivityHeaders: {
      setting: string;
      baskets: string;
      itemsets: string;
      rules: string;
      maxLift: string;
    };
    minItems1Label: string;
    minItems2Label: string;
    fruitHighlightTitle: string;
    timingTitle: string;
    timingSubtitle: string;
    legendPrep: string;
    legendFit: string;
    legendLabelRules: string;
    tooltipPrep: string;
    tooltipFit: string;
    tooltipLazy: string;
  };
  results: {
    eyebrow: string;
    title: string;
    subtitle: string;
    exportCsv: string;
    activeRunLabel: string;
    runFailedLabel: string;
    rulesUnit: string;
    metaStats: {
      baskets: string;
      itemsets: string;
      rules: string;
      wall: string;
    };
    presetLabels: Record<string, string>;
    oomAlertTitlePrefix: string;
    oomAlertBodyPrefix: string;
    oomAlertBodyMiddle: string;
    oomAlertBodySuffix: string;
    tablistAria: string;
    tabs: {
      rules: string;
      itemsets: string;
      matrix: string;
    };
    searchAria: string;
    searchPlaceholder: string;
    liftFilterAria: string;
    sortAria: string;
    sortOptions: {
      lift: string;
      confidence: string;
      support: string;
    };
    emptyStates: {
      failed: string;
      zeroRules: string;
      noFilterMatch: string;
      hint: string;
    };
    rulesHeaders: {
      antecedent: string;
      consequent: string;
      support: string;
      confidence: string;
      lift: string;
    };
    breakdown: {
      kicker: string;
      title: string;
      closeAria: string;
      ifBuys: string;
      thenAlsoBuys: string;
      support: string;
      confidence: string;
      lift: string;
      sentencePart1: string;
      sentencePart2: string;
      sentencePart3: string;
      sentencePart4: string;
      basketsApproxPrefix: string;
      basketsApproxSuffix: string;
    };
    itemsetsHeaders: {
      productIds: string;
      description: string;
      size: string;
      basketCount: string;
    };
    matrixHeaders: {
      runName: string;
      status: string;
      minSupp: string;
      minConf: string;
      minItems: string;
      itemsets: string;
      rules: string;
    };
    statusSuccess: string;
    statusFailed: string;
  };
  insights: {
    eyebrow: string;
    title: string;
    subtitle: string;
    disclaimer: string;
    measuredFindingLabel: string;
    proposedApplicationLabel: string;
    analyticalNoteLabel: string;
    cards: BusinessInsightLocalized[];
    simulatorTitle: string;
    simulatorSubtitlePrefix: string;
    simulatorSubtitleSuffix: string;
    recommendationsTitlePrefix: string;
    sortedByLift: string;
    emptyCartPrompt: string;
    antecedentLabel: string;
    liftSuffix: string;
    confSuffix: string;
  };
  deepDive: {
    eyebrow: string;
    title: string;
    subtitle: string;
    verifiedBadge: string;
    runtimeCardTitle: string;
    storageCardTitle: string;
    gridCardTitle: string;
    specs: {
      sparkImage: string;
      sparkScala: string;
      javaPython: string;
      sparkMaster: string;
      hdfsImage: string;
      namenodeUri: string;
      processedFormat: string;
      processedFormatValue: string;
      localCsvCap: string;
      rowsPerFile: string;
      minSupportSweep: string;
      minConfidenceSweep: string;
      minItemsFilter: string;
      suiteRuns: string;
      okLabel: string;
      failedLabel: string;
    };
    codeTabsAria: string;
    snippetTitles: Record<string, string>;
    limitationsTitle: string;
    improvementPathLabel: string;
    toggleDetailShow: string;
    toggleDetailHide: string;
    limitations: Array<{
      id: string;
      limitation: string;
      detail: string;
      improvement: string;
    }>;
  };
  conclusion: {
    eyebrow: string;
    title: string;
    paragraph1Part1: string;
    paragraph1Part2: string;
    paragraph1Part3: string;
    paragraph1Part4: string;
    paragraph2: string;
    openGitHub: string;
    backToTop: string;
    artifactsTitle: string;
    teamTitle: string;
    artifacts: Array<{
      path: string;
      role: string;
    }>;
    team: Array<{
      no: string;
      name: string;
      responsibility: string;
    }>;
    footerLeft: string;
    footerRight: string;
  };
}
