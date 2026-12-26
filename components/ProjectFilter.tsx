'use client';
import { useState } from 'react';
import { categoryNotes, type Category, type Project } from '@/content/projects';
import { ProjectCard } from './ProjectCard';

/** "All" groups projects by main category and leaves out the lead project, which is shown above the filter. */
export function ProjectFilter({ projects, leadSlug }: { projects: Project[]; leadSlug: string }) {
  const [category, setCategory] = useState<Category | 'All'>('All');
  const used = (Object.keys(categoryNotes) as Category[]).filter((c) => projects.some((p) => p.categories.includes(c)));
  const groups = category === 'All'
    ? used.map((c) => ({ name: c, items: projects.filter((p) => p.categories[0] === c && p.slug !== leadSlug) })).filter((g) => g.items.length > 0)
    : [{ name: category, items: projects.filter((p) => p.categories.includes(category)) }];
  const count = category === 'All' ? projects.length : groups[0].items.length;
  return (
    <>
      <div className="tabs" role="group" aria-label="Filter projects by category">
        {(['All', ...used] as const).map((c) => (
          <button key={c} type="button" aria-pressed={c === category} onClick={() => setCategory(c)}>{c}</button>
        ))}
      </div>
      <p className="count" aria-live="polite">{count} {count === 1 ? 'project' : 'projects'}{category === 'All' && ', including the one above'}</p>
      {groups.map((g) => (
        <section className="group" key={g.name}>
          <h2>{g.name}</h2>
          <p>{categoryNotes[g.name]}</p>
          <div className="grid grid-2">{g.items.map((p) => <ProjectCard key={p.slug} project={p} />)}</div>
        </section>
      ))}
    </>
  );
}
