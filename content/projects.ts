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
    slug: 'toronto-fire-incidents',
    stats: [
      { value: '13.9%', label: 'lower response-time error than the baseline, 2024' },
      { value: '36,564', label: 'incident records, 2011 to 2024' },
      { value: '37.7%', label: 'of high-loss fires caught by reviewing about 20% of cases' },
    ],
    outcome: 'Response-time error 13.9% below the baseline on 2024 fires',
    repo: '18_toronto-fire-incident-analysis',
    title: 'Toronto Fire Incident Analysis',
    categories: ['Machine learning', 'Forecasting', 'Statistics'],
    summary: 'Predicts fire response times, flags high-loss fires and forecasts weekly demand from 14 years of City of Toronto open data.',
    badges: [
      '36,564 incident records',
      '2011 to 2024',
      'Three prediction tasks',
    ],
    tools: ['Python', 'pandas', 'scikit-learn', 'statsmodels', 'matplotlib'],
    work: 'Group',
    featured: true,
    problem: 'A planning team wants to know how much of response time, financial loss and weekly fire demand can be predicted from what is known when a call comes in.',
    data: 'City of Toronto fire incident records from 2011 to 2024, with Statistics Canada price data to convert losses to 2024 dollars. The main analysis uses the 26,029 records classed as actual fires.',
    approach: [
      'Used only information available near the first alarm: event type, location and time.',
      'Trained on 2011 to 2022 and tested on later years in order, so no future data reached the models.',
      'Compared linear models, random forests and gradient boosting against a simple baseline for each task.',
      'Set improvement targets before tuning, then reported which ones were missed.',
    ],
    findings: [
      'Gradient boosting predicted 2024 response times with an average error of 1.34 minutes, against 1.56 for the baseline.',
      'The loss model caught 37.7% of high-loss fires while flagging 19.8% of incidents, but 80.8% of its flags were false alarms.',
      'The weekly forecast improved on the baseline by only 3.8%, short of the 10% target.',
    ],
    limits: 'Most of the variation in response time stays unexplained, with an R-squared of 0.148. The 2024 data had been looked at in early screening, so it is not a fully untouched test. The results suit planning, not live dispatch.',
    myPart: 'Led the development and tuning of the regression and classification models, compared them against baselines and evaluated how well they predicted.',
    visuals: [
      { src: '/images/fire-response.webp', alt: 'Bar chart of response-time error in 2024: baseline 1.555 minutes, ridge 1.445, random forest 1.377, gradient boosting 1.340', caption: 'Response-time error by model, drawn from the report\'s results', chart: true },
      { src: '/images/fire-loss.webp', alt: 'Confusion matrix for 2024: 77 high-loss fires caught, 127 missed, 325 false alarms and 1,503 correctly left out', caption: 'High-loss fires caught and missed in 2024', chart: true },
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
    slug: 'customer-purchase-value',
    stats: [
      { value: '0.777', label: 'R-squared with four predictors' },
      { value: '$20.01', label: 'more spent by customers who used a promotion, other factors held equal' },
      { value: '5,000', label: 'synthetic customer records' },
    ],
    outcome: 'Four factors explain 77.7% of the variation in spending (synthetic data)',
    repo: '15_customer-purchase-value-regression',
    title: 'Customer Purchase Value Regression',
    categories: ['Statistics'],
    summary: 'Finds what drives how much customers spend, using multiple regression in R on a synthetic marketing dataset.',
    badges: [
      '5,000 synthetic customers',
      'R-squared 0.777',
      'Six diagnostic checks',
    ],
    tools: ['R', 'car', 'lmtest', 'MASS', 'corrplot'],
    work: 'Individual',
    featured: true,
    problem: 'A marketing team wants to know which customer behaviours go with higher spending, and which popular metrics tell it nothing.',
    data: 'A synthetic marketing dataset of 5,000 customers and 15 variables, with no missing values.',
    approach: [
      'Chose income, promotion use, pages viewed and website visits from the correlations, then confirmed the choice with a nested F-test.',
      'Compared an income-only model, a four-factor model and versions with interactions and transformations.',
      'Checked linearity, normality, constant variance, collinearity, independence and influential points.',
      'Used 10-fold cross-validation to compare errors on data the model had not seen.',
    ],
    findings: [
      'Adding three factors to income raised R-squared from 0.340 to 0.777 and cut the typical error from $17.43 to $10.13.',
      'Using a promotion went with $20.01 more spending, and the effect did not depend on income.',
      'Ad impressions, clicks, email opens and time on site showed no measurable link with spending.',
    ],
    limits: 'The results are associations, not proof of cause. The data are synthetic and unusually clean, so the same model would likely fit real customers less well.',
    myPart: 'Individual project. Selected the predictors, built and tested the models in R, and wrote the report.',
    visuals: [
      { src: '/images/purchase-drivers.webp', alt: 'Four charts showing purchase amount rising with income, pages viewed, website visits and promotion use', caption: 'Purchase value against each predictor', chart: true },
      { src: '/images/purchase-correlation.webp', alt: 'Correlation matrix where only income, promotion use, pages viewed and website visits relate to purchase amount', caption: 'Correlation between all variables', chart: true },
    ],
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
    summary: 'A live test of whether better forecasts and strict risk limits can beat simply holding equal amounts of every stock. It is being rebuilt as five models.',
    badges: [
      'Prophet price forecasting',
      'Markowitz optimization',
      'Daily live results',
    ],
    tools: ['Python', 'Prophet', 'SciPy', 'Supabase', 'Streamlit', 'Poetry', 'CircleCI'],
    work: 'Personal',
    featured: true,
    problem: 'In an earlier group study, equal weights beat every optimized portfolio. This personal project asks whether better forecasts and stricter risk limits can close that gap.',
    data: 'Historical daily asset prices. It follows 12 US-listed stocks, with data starting in 2024.',
    approach: [
      'Fit Prophet to each price history and forecast the next trading day.',
      'Estimate risk from the historical covariance of asset returns.',
      'Solve for long-only weights with the SciPy SLSQP solver, with adjustable risk aversion and minimum allocation.',
      'Save results to Supabase every day, then publish the forecasts and weights on this site.',
      'Backtest against assuming no price change.',
      'Next: a new portfolio model with risk, position and sector limits, then five forecasting models tested against each other.',
    ],
    findings: [
      'The backtest covered 720 next-day forecasts. The average miss was 2.36%, against 2.28% for assuming no change.',
      'The revised model starts from the latest price. Its average miss is down from 7.21% to 2.36%.',
    ],
    limits: 'The model does not beat assuming no price change, and trading costs are not included. The project is for illustration only and is not financial advice.',
    liveUrl: '/forecasts/',
    diagram: 'flow',
    steps: ['Price history', 'Prophet forecast', 'Portfolio weights', 'Supabase', 'Live page'],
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
    slug: 'healthcare-performance-dashboards',
    stats: [
      { value: '1.98%', label: 'average error predicting monthly revenue, 2021' },
      { value: '$2.14M', label: 'estimated saving in the selected scenario (simulated)' },
      { value: '1,500', label: 'simulated encounters' },
    ],
    outcome: 'Monthly revenue predicted within 1.98% on average in the 2021 test year',
    repo: '17_healthcare-encounter-powerbi-analytics',
    title: 'Healthcare Performance Dashboards',
    categories: ['BI & dashboards', 'Forecasting', 'Statistics'],
    summary: 'Two Power BI workbooks that take simulated hospital encounters from description and diagnosis to forecasts and what-if scenarios.',
    badges: [
      '1,500 simulated encounters',
      'Two Power BI workbooks',
      'Test MAPE 1.98%',
    ],
    tools: ['Power BI', 'DAX', 'Power Query'],
    work: 'Group',
    featured: true,
    problem: 'Hospital managers need to see where readmissions and costs are high, what revenue may look like next, and what a cost or length-of-stay change could be worth.',
    data: 'Simulated data covering 1,500 encounters, 479 patients and 10 facilities from 2019 to 2021, plus the US Medical Care price index as an outside benchmark.',
    approach: [
      'Built a star schema with one row per encounter and seven dimension tables.',
      'Designed pages for patients, clinical results, facilities and finances, with drill-through and a decomposition tree.',
      'Fitted a regression in DAX on 2019 and 2020, then tested it on the 12 months of 2021.',
      'Added what-if controls for cost and length of stay.',
    ],
    findings: [
      'Imaging encounters had a 20.06% readmission rate, against 13.97% for all others.',
      'The regression reached an R-squared of 0.977 on the 2021 test months.',
      'Cutting cost and length of stay by 5% each would lift margin from 39.61% to 45.50%, if revenue stays constant.',
    ],
    limits: 'The data are simulated and cover only 36 months. Cost and revenue come from the same encounters, which makes the regression fit look strong. The revenue forecast itself was not tested on held-out data.',
    visuals: [
      { src: '/images/health-scenario.webp', alt: 'Power BI dashboard with a revenue forecast, predicted against actual revenue, and cost and length-of-stay scenario controls', caption: 'Forecast and what-if scenarios' },
      { src: '/images/health-regression.webp', alt: 'Line chart of actual and predicted monthly revenue in 2021, closely matched', caption: 'Actual and predicted revenue, 2021', chart: true },
      { src: '/images/health-margin.webp', alt: 'Bar chart: cost falls from $21.92M to $19.78M and margin rises from $14.38M to $16.51M in the selected scenario', caption: 'Baseline against the selected scenario', chart: true },
    ],
  },
  {
    slug: 'beyond-roas',
    diagram: 'flow',
    steps: ['Run experiment', 'Calibrate', 'Fit mix model', 'Move budget', 'Test again'],
    repo: '16_beyond-roas-marketing-measurement',
    title: 'Beyond ROAS: Measuring Marketing Impact',
    categories: ['Statistics'],
    summary: 'A research presentation on why ad attribution can overstate impact, and how marketing mix models and experiments give a better answer.',
    badges: [
      'Research presentation',
      'Based on published experiments',
    ],
    tools: ['Marketing mix modelling', 'Meta Robyn'],
    work: 'Individual',
    featured: false,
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
