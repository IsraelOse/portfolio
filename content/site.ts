/** Everything personal lives here. A null value hides that item across the site. */
export const site = {
  url: 'https://iooanalytics.com',
  name: 'Israel Obokohwo',
  shortName: 'IO',
  role: 'Data Analytics | Forecasting | Data Engineering | BI',
  location: 'Niagara region, Ontario',
  timeZone: 'America/Toronto',
  timeZoneLabel: 'Ontario',
  github: 'https://github.com/IsraelOse',
  linkedin: 'https://www.linkedin.com/in/IsraelObokohwo' as string | null,
  email: 'israelobokohwo@gmail.com' as string | null,
  /** File in public/, for example '/resume.pdf'. */
  resumePdf: null as string | null,
  /** File in public/images/, for example '/images/photo.webp'. */
  photo: null as string | null,
  description:
    'Portfolio of Israel Obokohwo: forecasting, machine learning, data engineering and BI projects, built on a banking and finance background.',
};

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/about/', label: 'About' },
  { href: '/resume/', label: 'Resume' },
  { href: '/projects/', label: 'Projects' },
  { href: '/contact/', label: 'Contact' },
];

export const services = [
  { title: 'Data analysis', text: 'Cleaning messy data, testing hypotheses and explaining what the results do and do not show.' },
  { title: 'Forecasting and modelling', text: 'Time series forecasts, classification and regression models, and optimization, checked against simple baselines.' },
  { title: 'Data engineering', text: 'Repeatable pipelines and star-schema models with validation built in, so reports rest on data you can trace.' },
  { title: 'BI and visualization', text: 'Tableau and Power BI dashboards designed around the decision someone has to make.' },
];

export const tools: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Python', 'SQL', 'R', 'DAX'] },
  { group: 'Analysis and modelling', items: ['pandas', 'NumPy', 'SciPy', 'scikit-learn', 'XGBoost', 'statsmodels', 'Prophet', 'tidyverse'] },
  { group: 'Optimization', items: ['Gurobi', 'OR-Tools', 'HiGHS'] },
  { group: 'BI and reporting', items: ['Tableau', 'Power BI', 'Excel', 'Streamlit', 'R Markdown'] },
  { group: 'Data and workflow', items: ['MySQL', 'Supabase', 'Jupyter', 'Git', 'GitHub Actions', 'CircleCI', 'pytest', 'Poetry'] },
];

export const education = [
  { title: 'Master of Data Analytics', place: 'University of Niagara Falls Canada', note: 'In progress' },
  { title: 'BSc Banking and Finance', place: null, note: null },
  { title: 'Diploma in Financial Analysis', place: null, note: null },
];

/** Each figure comes from the named project's repository. */
export const figures = [
  { value: 1067371, label: 'transaction lines cleaned', source: 'Online Retail', suffix: '' },
  { value: 45211, label: 'campaign records analyzed', source: 'Bank Term Deposit', suffix: '' },
  { value: 25, label: 'DAX measures written', source: 'Healthcare Data Warehouse', suffix: '' },
  { value: 4, label: 'forecast backtest error (MAPE)', source: 'Global Mobile Market', suffix: '%' },
];
