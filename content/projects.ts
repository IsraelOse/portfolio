export type Category = 'Forecasting' | 'Machine learning' | 'BI & dashboards' | 'Data engineering' | 'Optimization' | 'Statistics';

export type Project = {
  slug: string;
  repo: string;
  title: string;
  categories: Category[];
  summary: string;
  badges: string[];
  tools: string[];
  work: 'Individual' | 'Group' | 'Personal' | null;
  featured: boolean;
  problem?: string;
  data?: string;
  approach?: string[];
  findings?: string[];
  limits?: string;
  /** What Israel did. Leave out until confirmed. */
  myPart?: string;
  /** Hidden projects are left out of the site entirely. */
  hidden?: boolean;
  visuals?: { src: string; alt: string; caption: string; chart?: boolean }[];
  /** Headline figures, each stated in the project's repository. The first two show on the lead card. */
  stats?: { value: string; label: string }[];
  /** One-line result shown in bold on the card. */
  outcome?: string;
  /** Chart for the card when there is no case study. */
  thumb?: string;
  diagram?: 'star' | 'flow';
  /** Five short steps, needed when diagram is 'flow'. */
  steps?: string[];
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    slug: 'global-mobile-market',
    stats: [
      { value: '127%', label: 'quarterly revenue growth, 2022 Q1 to 2024 Q2 (simulated)' },
      { value: '4.0%', label: 'forecast backtest error (MAPE)' },
      { value: '39,960', label: 'simulated sales records' },
    ],
    outcome: 'Nine new models drove 74% of the first-half revenue increase (simulated)',
    repo: 'global-mobile-market-analytics-tableau',
    title: 'Global Mobile Market Analytics',
    categories: ['BI & dashboards', 'Forecasting', 'Statistics'],
    summary: 'A Tableau workbook asking where a mobile device company should grow next and whether 5G supports a price premium, using a simulated course dataset.',
    badges: [
      '39,960 simulated sales records',
      'Four interactive dashboards',
      'Backtest MAPE 4.0%',
    ],
    tools: ['Tableau', 'Python', 'pandas', 'SciPy', 'Excel'],
    work: 'Group',
    featured: true,
    problem: 'A multinational mobile device company needs to decide where to grow next, and whether 5G justifies a price premium.',
    data: 'A simulated course dataset of 39,960 sales records from January 2022 to June 2024, with product, country and date tables.',
    approach: [
      'Related the sales table to product, country, date and engineered feature tables, keeping each table at its own grain.',
      'Recovered missing prices from revenue and units, and filled missing ratings with the model median.',
      'Forecast revenue with exponential smoothing and checked it against naive baselines using a rolling-origin backtest.',
      'Scored brands on growth, revenue share, rating and 5G uptake, with adjustable weights and thresholds.',
    ],
    findings: [
      'Quarterly revenue rose from $201.5M in 2022 Q1 to $458.0M in 2024 Q2, an increase of 127%.',
      'Nine newly launched models added $121.2M of the $164.4M first-half increase, or 74%.',
      '5G records sold at $699 on average against $711 for non-5G records.',
      'The forecast is about $2.00B over the next four quarters, with a 95% interval of $1.92B to $2.08B.',
    ],
    limits: 'The data are simulated, so findings are associations only. There are no costs or margins, the history covers 30 months, and score weights are a judgement.',
    myPart: 'Built the Tableau workbook, ran the analysis, and wrote the report and presentation.',
    visuals: [
      { src: '/images/mobile-overview.webp', alt: 'Tableau dashboard with revenue, units and price KPIs, a world map and brand revenue breakdown', caption: 'Market overview' },
      { src: '/images/mobile-drivers.webp', alt: 'Tableau dashboard comparing category growth, price against rating, brand rank and 5G share', caption: 'What drives performance' },
      { src: '/images/mobile-forecast.webp', alt: 'Tableau dashboard showing a four-quarter revenue forecast with a 95% interval', caption: 'Revenue forecast' },
      { src: '/images/mobile-invest.webp', alt: 'Tableau dashboard ranking brands by an adjustable market opportunity score', caption: 'Where to invest next' },
    ],
  },
  {
    slug: 'healthcare-data-warehouse',
    stats: [
      { value: '1,500', label: 'encounters modelled' },
      { value: '25', label: 'DAX measures written' },
      { value: '24.9%', label: 'of discharge dates found unreliable and rebuilt' },
    ],
    outcome: 'Unreliable discharge dates rebuilt for 24.9% of encounters',
    repo: 'healthcare-data-warehouse-powerbi',
    title: 'Healthcare Data Warehouse',
    categories: ['Data engineering', 'BI & dashboards'],
    summary: 'A star-schema warehouse for hospital encounters with a Power BI report covering executive, clinical and financial views.',
    badges: [
      '1,500 encounters modelled',
      '25 DAX measures',
      'Four-page Power BI report',
    ],
    tools: ['Power BI', 'DAX'],
    work: 'Individual',
    featured: true,
    problem: 'Hospital encounter data needs a consistent model, and fixes for unreliable fields, before it can support executive, clinical and financial reporting.',
    data: 'An encounter fact table of 1,500 rows with seven dimensions, including patient, provider, facility and diagnosis.',
    approach: [
      'Designed a Kimball star schema with separate date roles for admission and discharge.',
      'Detected invalid discharge dates and rebuilt them from admission date and length of stay instead of dropping rows.',
      'Wrote a DAX measure library covering counting, statistical, logical, filter context and time intelligence functions.',
      'Built report pages for model validation, executive, clinical and financial views.',
    ],
    findings: [
      'Discharge dates were unreliable for 24.9% of encounters and were regenerated.',
      'Imaging had a readmission rate of about 20.1%, compared with 14.1% for Surgery and 13.9% for Lab.',
      'Margin was flat at about 39.6% to 39.7% across facility types.',
      'Lab work made up 44.9% of total billing of $36.29M.',
    ],
    limits: 'About a quarter of discharge dates were reconstructed, so results should not be read as evidence about real hospitals.',
    myPart: 'Individual project. Designed the data model, handled the data-quality fixes, wrote the DAX measures and built the report.',
    diagram: 'star',
  },
  {
    slug: 'robust-portfolio-optimization',
    repo: 'robust-portfolio-optimization',
    title: 'Robust Portfolio Optimization',
    categories: ['Optimization', 'Statistics'],
    summary: 'A study of whether accounting for uncertainty in expected returns improves on standard mean-variance portfolios of US industries.',
    badges: [
      '49 US industry portfolios',
      '11,595 daily observations',
      '1980 to 2025 data',
    ],
    tools: ['Python', 'Gurobi', 'SciPy', 'HiGHS', 'Streamlit'],
    work: 'Group',
    featured: true,
    problem: 'Mean-variance optimization treats estimated returns as known. The study asks whether modelling estimation error improves risk-adjusted performance.',
    data: 'Daily returns for 49 US industry portfolios and market factors from the Kenneth R. French Data Library, covering 1980 to 2025.',
    approach: [
      'Compared Markowitz with robust box and robust ellipsoid models, plus a mixed-integer extension limiting holdings.',
      'Backtested from 2000 to 2025 with monthly rebalancing on five years of prior data, including assumed trading costs.',
      'Tested performance differences with autocorrelation-robust inference and adjustment for multiple comparisons.',
      'Built a Streamlit app that turns portfolio weights into capital allocations.',
    ],
    findings: [
      'The robust ellipsoid model had a Sharpe ratio of 0.4334, compared with 0.3970 for Markowitz.',
      'That improvement was not statistically significant at the 5% level.',
      'Equal weighting had the highest observed annual growth rate, 10.04%, and Sharpe ratio, 0.4926.',
    ],
    limits: 'Industry portfolios are not directly tradable, trading costs are illustrative, and past performance does not guarantee future results. This is an academic prototype.',
    hidden: true,
    liveUrl: 'https://robust-portfolio-optimization.streamlit.app/',
    visuals: [
      { src: '/images/robust-wealth.webp', alt: 'Line chart of net wealth from 2000 to 2025 for five portfolio strategies on a log scale', caption: 'Net wealth by strategy, 2000 to 2025' },
    ],
  },
  {
    slug: 'bank-term-deposit',
    stats: [
      { value: '45,211', label: 'campaign records analyzed' },
      { value: '2.67', label: 'lift when contacting the top 20%' },
      { value: '565', label: 'subscribers reached, against about 212 at random' },
    ],
    outcome: 'Top 20% of the list reaches 565 subscribers, against about 212 at random',
    repo: 'bank-term-deposit-marketing',
    title: 'Bank Term Deposit Marketing',
    categories: ['Machine learning', 'Statistics', 'BI & dashboards'],
    summary: 'Predicts which customers are likely to subscribe to a term deposit, to help prioritize outreach when campaign resources are limited.',
    badges: [
      '45,211 campaign records',
      'Lift of 2.67 at 20%',
      'Four tested hypotheses',
    ],
    tools: ['Python', 'MySQL', 'Tableau', 'pandas'],
    work: 'Group',
    featured: true,
    problem: 'A bank cannot contact everyone, so it needs to rank customers by likelihood of subscribing to a term deposit.',
    data: 'The UCI Bank Marketing dataset: 45,211 campaign observations with 5,289 subscriptions. Observations are not verified unique customers.',
    approach: [
      'Prepared and checked the data with MySQL and Python.',
      'Tested subscription differences by loan status and previous campaign outcome.',
      'Compared logistic regression, random forest and gradient boosting, leaving out information unavailable before a call.',
      'Measured how many subscribers are captured when contacting the top 10%, 20% or 30% of ranked records.',
    ],
    findings: [
      'Records with neither loan type subscribed at about 18.22%, against 6.07% for records with both.',
      'Previous campaign successes subscribed at 64.73%, against about 9.87% for all other outcomes.',
      'Tuned gradient boosting reached about 89.55% accuracy, compared with 88.30% for always predicting no.',
      'Contacting the top 20% captured 565 subscribers, against about 212 expected at random.',
    ],
    limits: 'Results are retrospective, not causal or profit effects. No cost data were available, and earlier development cycles had examined the same holdout sample.',
    myPart: 'Designed and built the Tableau dashboards, formulated and tested the hypotheses, and ran quality checks on the project pipeline.',
    visuals: [
      { src: '/images/bank-call.webp', alt: 'Tableau dashboard showing how many subscribers are reached when calling the top 20% of ranked records', caption: 'Who should the bank call?' },
      { src: '/images/bank-who.webp', alt: 'Tableau dashboard of subscription rates by loan status, previous outcome, age and balance', caption: 'Who subscribes to term deposits?' },
      { src: '/images/bank-model.webp', alt: 'Tableau dashboard comparing model accuracy, precision and probability deciles', caption: 'Can a pre-call model beat guessing?' },
    ],
  },
  {
    slug: 'portfolio-forecasting-app',
    repo: 'Markowitz-portfolio-optimisation',
    title: 'Portfolio Forecasting App',
    categories: ['Forecasting', 'Optimization', 'Data engineering'],
    summary: 'A Python pipeline that forecasts asset prices with Prophet, optimizes portfolio weights and shows the results in a Streamlit dashboard.',
    badges: [
      'Prophet price forecasting',
      'Markowitz optimization',
      'Streamlit dashboard',
    ],
    tools: ['Python', 'Prophet', 'SciPy', 'Supabase', 'Streamlit', 'Poetry', 'CircleCI'],
    work: null,
    featured: true,
    problem: 'Choose portfolio weights using forecast prices while balancing expected return against risk.',
    data: 'Historical daily asset prices. The example setup uses five stock tickers with data starting in 2024.',
    approach: [
      'Fit Prophet to each price history and forecast the next trading day.',
      'Estimate risk from the historical covariance of asset returns.',
      'Solve for long-only weights with the SciPy SLSQP solver, with adjustable risk aversion and minimum allocation.',
      'Save results to Supabase and display weights, predictions and accuracy measures in Streamlit.',
    ],
    limits: 'The repository reports no performance results. The project is for illustration only and is not financial advice.',
    diagram: 'flow',
    steps: ['Price history', 'Prophet forecast', 'Portfolio weights', 'Supabase', 'Streamlit dashboard'],
  },
  {
    slug: 'calgary-building-inspections',
    stats: [
      { value: '~105,000', label: 'building inspections' },
      { value: '0.720', label: 'random forest test ROC-AUC' },
      { value: '1.4%', label: 'of model importance came from zone' },
    ],
    outcome: 'Inspection type and year matter far more than zone',
    repo: 'calgary-building-inspections',
    title: 'Calgary Building Inspections',
    categories: ['Statistics', 'Machine learning', 'Data engineering'],
    summary: 'Examines whether geographic zone or inspection type better explains building inspection failures in Calgary.',
    badges: [
      'About 105,000 inspections',
      'Random Forest ROC-AUC 0.720',
      'Three models compared',
    ],
    tools: ['Python', 'pandas', 'scikit-learn', 'SciPy', 'SQL'],
    work: 'Group',
    featured: true,
    problem: 'Find what drives building inspection failure, geographic zone or inspection type, to guide where inspection effort goes.',
    data: 'About 105,000 Calgary building inspections with zone, inspection type, year and outcome.',
    approach: [
      'Removed records with missing outcomes or years and corrected data types and dates.',
      'Tested the link between zone and failure with a chi-square test and measured its strength.',
      'Compared logistic regression, decision tree and random forest models with cross-validation and a held-out test set.',
      'Split random forest feature importance between zone and inspection type with year.',
    ],
    findings: [
      'Zone and outcome were significantly associated, but the effect was negligible, with a Cramér\'s V of 0.015.',
      'Zone features held 1.4% of random forest importance, against 98.6% for inspection type and year.',
      'The random forest reached a test ROC-AUC of 0.720.',
    ],
    limits: 'Random forest recall was 0.220 on the test set, so many failures are missed. The findings show association, not cause.',
    myPart: 'Carried out the project from start to finish: data preparation, statistical tests, models and report. Teammates reviewed the work for quality.',
    visuals: [
      { src: '/images/calgary-type.webp', alt: 'Bar chart of failure rate by inspection type, highest for gas final at 82.4%', caption: 'Failure rate by inspection type', chart: true },
      { src: '/images/calgary-zone.webp', alt: 'Bar chart showing similar failure rates across four city zones, from 36.3% to 38.1%', caption: 'Failure rate by zone', chart: true },
    ],
  },
  {
    slug: 'predictive-maintenance-classification',
    thumb: '/images/predictive-sm.webp',
    repo: 'predictive-maintenance-classification',
    title: 'Predictive Maintenance Classification',
    categories: ['Machine learning', 'Data engineering'],
    summary: 'Predicts machine failure from sensor and process readings where failures are rare.',
    badges: [
      '10,000 rows',
      'About 3.4% failure rate',
    ],
    tools: ['Python', 'pandas', 'scikit-learn', 'XGBoost', 'imbalanced-learn'],
    work: null,
    featured: false,
  },
  {
    slug: 'production-distribution-optimization',
    thumb: '/images/production-sm.webp',
    repo: 'production-distribution-optimization',
    title: 'Production and Distribution Optimization',
    categories: ['Optimization', 'Statistics'],
    summary: 'Mixed-integer models for production and distribution planning under disruptions, tested on synthetic data.',
    badges: [
      '23 verification tests passed',
      'Cross-checked with HiGHS',
    ],
    tools: ['Python', 'OR-Tools', 'SCIP', 'HiGHS'],
    work: 'Group',
    featured: false,
  },
  {
    slug: 'online-retail',
    thumb: '/images/retail-sm.webp',
    repo: 'customer-segmentation-online-retail',
    title: 'Online Retail Purchase Prediction',
    categories: ['Machine learning', 'Data engineering'],
    summary: 'Cleans online retail transaction data and uses linear regression to predict the quantity bought on each order line.',
    badges: [
      '1,067,371 transaction lines',
      'Chronological train and test split',
    ],
    tools: ['Python', 'pandas'],
    work: 'Individual',
    featured: false,
  },
  {
    slug: 'credit-default-risk',
    thumb: '/images/credit-sm.webp',
    repo: 'credit-default-risk-prediction',
    title: 'Credit Default Risk Prediction',
    categories: ['Machine learning'],
    summary: 'Predicts loan default from information available at application time using logistic regression and random forest.',
    badges: [
      '85,000 loan applications',
      'Test ROC-AUC about 0.72',
    ],
    tools: ['Python', 'pandas', 'scikit-learn'],
    work: 'Group',
    featured: false,
  },
  {
    slug: 'nexstyle-marketing-analytics',
    thumb: '/images/funnel-sm.webp',
    repo: 'nexstyle-marketing-analytics',
    title: 'NexStyle Marketing Analytics',
    categories: ['Statistics'],
    summary: 'Analyzes the marketing funnel, paid search and organic search of a fictional retailer and recommends a budget allocation.',
    badges: [
      'Fictional retailer case',
      'Full marketing funnel',
    ],
    tools: ['R', 'tidyverse', 'R Markdown'],
    work: null,
    featured: false,
  },
  {
    slug: 'canada-ecommerce-pestel',
    diagram: 'flow',
    steps: ['Load indicators', 'Merge by month', 'Fill two gaps', 'Validate', 'Export dataset'],
    repo: 'canada-ecommerce-pestel',
    title: 'Canada E-commerce PESTEL Analysis',
    categories: ['Data engineering', 'Statistics'],
    summary: 'Combines public economic, social and technology indicators into one monthly dataset for the Canadian e-commerce market.',
    badges: [
      'Eight public indicators',
      '108 monthly rows',
    ],
    tools: ['Python', 'pandas', 'scikit-learn', 'openpyxl'],
    work: null,
    featured: false,
  },
  {
    slug: 'customer-segmentation-r',
    thumb: '/images/segments-sm.webp',
    repo: 'customer-segmentation-regression-R',
    title: 'Customer Segmentation and Sales Regression',
    categories: ['Machine learning', 'Statistics'],
    summary: 'Groups customers by behaviour and models purchasing with multiple linear regression in R.',
    badges: [
      'Customer segment profiles',
      'Multiple linear regression',
    ],
    tools: ['R', 'tidyverse', 'factoextra'],
    work: 'Group',
    featured: false,
  },
  {
    slug: 'road-collision-analysis',
    diagram: 'flow',
    steps: ['Load records', 'Clean', 'Derive flags', 'Aggregate', 'Summary by force'],
    repo: 'road-collision-analysis',
    title: 'Road Collision Analysis',
    categories: ['Data engineering'],
    summary: 'A pipeline that cleans, joins and summarizes 2023 road collision and vehicle records by police force.',
    badges: [
      '8,000 unique collisions',
      '44 police forces',
    ],
    tools: ['Python', 'pandas', 'NumPy'],
    work: null,
    featured: false,
  },
  {
    slug: 'everfresh-chain-store',
    diagram: 'flow',
    steps: ['Extract', 'Validate', 'Transform', 'Analyse', 'Load tables'],
    repo: 'everfresh-chain-store',
    title: 'EverFresh Store Data Pipeline',
    categories: ['Data engineering'],
    summary: 'A pipeline that turns store records and revenue assumptions into staging and reporting tables for a fictional grocery chain.',
    badges: [
      'Fictional 11-store chain',
      'Automated pytest checks',
    ],
    tools: ['Python', 'uv', 'pytest', 'pre-commit', 'Airflow'],
    work: null,
    featured: false,
  },
];

export const visibleProjects = projects.filter((p) => !p.hidden);
export const featuredProjects = visibleProjects.filter((p) => p.featured);
export const repoUrl = (p: Project) => `https://github.com/IsraelOse/${p.repo}`;

export const categoryNotes: Record<Category, string> = {
  'BI & dashboards': 'Tableau and Power BI reports built around a decision.',
  Forecasting: 'Time series forecasts and what to do with them.',
  'Machine learning': 'Models that predict an outcome, tested on data they have not seen.',
  Statistics: 'Hypothesis tests, segmentation and regression.',
  'Data engineering': 'Pipelines and data models with checks built in.',
  Optimization: 'Finding the best plan under limits and uncertainty.',
};

/** Main category first, then how the work was done. */
export const projectLabels = (p: Project): string[] => [p.categories[0], ...(p.work ? [p.work] : [])];
