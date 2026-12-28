import { services, site } from './site';

/** The same person appears on several pages, so search engines match them by this id. */
export const person = {
  '@type': 'Person',
  '@id': `${site.url}/#person`,
  name: site.name,
  alternateName: site.shortName,
  url: site.url,
  description: site.description,
  ...(site.photo && { image: site.url + site.photo }),
  sameAs: [site.github, site.linkedin].filter(Boolean),
  affiliation: { '@type': 'CollegeOrUniversity', name: 'University of Niagara Falls Canada' },
  knowsAbout: services.map((s) => s.title),
};

export const website = {
  '@type': 'WebSite',
  '@id': `${site.url}/#website`,
  name: site.name,
  alternateName: ['IO Analytics', 'iooanalytics.com'],
  url: `${site.url}/`,
  inLanguage: 'en-CA',
  publisher: { '@id': person['@id'] },
};

export const breadcrumbs = (trail: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, item: site.url + t.path })),
});
