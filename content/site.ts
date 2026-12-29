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

/** `live` makes the link blink red. `short` is its label on phones. */
export const nav: { href: string; label: string; short?: string; icon: 'home' | 'user' | 'file' | 'folder' | 'trend' | 'mail'; live?: boolean }[] = [
  { href: '/', label: 'Home', icon: 'home' },
  { href: '/about/', label: 'About', icon: 'user' },
  { href: '/resume/', label: 'Resume', icon: 'file' },
  { href: '/projects/', label: 'Projects', icon: 'folder' },
  { href: '/forecasts/', label: 'Live Analytics Project', short: 'Live', icon: 'trend', live: true },
  { href: '/contact/', label: 'Contact', icon: 'mail' },
];

export const services = [
  { title: 'Data analysis', icon: 'search' as const, text: 'Cleaning messy data, testing hypotheses and explaining what the results do and do not show.' },
  { title: 'Forecasting and modelling', icon: 'trend' as const, text: 'Time series forecasts, classification and regression models, and optimization, checked against simple baselines.' },
  { title: 'Data engineering', icon: 'database' as const, text: 'Repeatable pipelines and star-schema models with validation built in, so reports rest on data you can trace.' },
  { title: 'BI and visualization', icon: 'chart' as const, text: 'Tableau and Power BI dashboards designed around the decision someone has to make.' },
];

/** Logos on the home page. Files are in public/icons; a glyph name is used where no open-licence logo exists. */
export const toolLogos: { name: string; logo?: string; glyph?: 'dashboard' | 'chart' | 'table'; color?: string }[] = [
  { name: 'Python', logo: 'python' }, { name: 'R', logo: 'r' }, { name: 'MySQL', logo: 'mysql' },
  { name: 'Tableau', glyph: 'dashboard', color: '#2f5d8a' }, { name: 'Power BI', glyph: 'chart', color: '#b98a00' }, { name: 'Excel', glyph: 'table', color: '#1f7a45' },
  { name: 'pandas', logo: 'pandas' }, { name: 'NumPy', logo: 'numpy' }, { name: 'SciPy', logo: 'scipy' },
  { name: 'scikit-learn', logo: 'scikitlearn' }, { name: 'tidyverse', logo: 'tidyverse' }, { name: 'Gurobi', logo: 'gurobi' },
  { name: 'Streamlit', logo: 'streamlit' }, { name: 'Supabase', logo: 'supabase' }, { name: 'Jupyter', logo: 'jupyter' },
  { name: 'pytest', logo: 'pytest' }, { name: 'Git', logo: 'git' }, { name: 'GitHub Actions', logo: 'githubactions' },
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
