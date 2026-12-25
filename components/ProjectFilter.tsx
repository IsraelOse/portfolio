'use client';
import { useState } from 'react';
import type { Category, Project } from '@/content/projects';
import { ProjectCard } from './ProjectCard';

export function ProjectFilter({ projects }: { projects: Project[] }) {
  const [category, setCategory] = useState<Category | 'All'>('All');
  const categories = ['All', ...new Set(projects.flatMap((p) => p.categories))] as (Category | 'All')[];
  const shown = projects.filter((p) => category === 'All' || p.categories.includes(category));
  return (
    <>
      <div className="chips" role="group" aria-label="Filter projects by category">
        {categories.map((c) => (
          <button key={c} type="button" aria-pressed={c === category} onClick={() => setCategory(c)}>{c}</button>
        ))}
      </div>
      <p className="count" aria-live="polite">{shown.length} {shown.length === 1 ? 'project' : 'projects'}</p>
      {[true, false].map((featured) => {
        const group = shown.filter((p) => p.featured === featured);
        return group.length > 0 && (
          <div key={String(featured)} className={`grid ${featured ? 'grid-2' : 'grid-3'}`}>
            {group.map((p) => <ProjectCard key={p.slug} project={p} level={2} />)}
          </div>
        );
      })}
    </>
  );
}
