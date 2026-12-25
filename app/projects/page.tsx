import type { Metadata } from 'next';
import { ProjectFilter } from '@/components/ProjectFilter';
import { visibleProjects } from '@/content/projects';

export const metadata: Metadata = { title: 'Projects', description: 'Forecasting, machine learning, BI, data engineering and optimization projects by Israel Obokohwo.', alternates: { canonical: '/projects/' } };

export default function Projects() {
  return (
    <section className="block">
      <h1>Projects</h1>
      <p className="lede">Case studies come first, followed by smaller projects that link straight to their code.</p>
      <ProjectFilter projects={visibleProjects} />
    </section>
  );
}
