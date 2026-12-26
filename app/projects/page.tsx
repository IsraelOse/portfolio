import type { Metadata } from 'next';
import { LeadProject } from '@/components/LeadProject';
import { PageHero } from '@/components/PageHero';
import { ProjectFilter } from '@/components/ProjectFilter';
import { featuredProjects, visibleProjects } from '@/content/projects';

export const metadata: Metadata = { title: 'Projects', description: 'Forecasting, machine learning, BI, data engineering and optimization projects by Israel Obokohwo.', alternates: { canonical: '/projects/' } };

export default function Projects() {
  const [lead] = featuredProjects;
  return (
    <>
      <PageHero title="Projects" text="Each case study covers the question, the approach and what came out. Smaller projects link straight to their code.">
        <ul className="counts"><li><strong>{visibleProjects.length}</strong> projects</li><li><strong>{featuredProjects.length}</strong> case studies</li></ul>
      </PageHero>
      <div className="page projects">
        <LeadProject project={lead} level={2} />
        <ProjectFilter projects={visibleProjects} leadSlug={lead.slug} />
      </div>
    </>
  );
}
