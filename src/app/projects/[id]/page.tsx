import { projectsData } from '@/data/projectsData';
import { notFound } from 'next/navigation';
import ProjectDetailClient from './ProjectDetailClient';

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    id: project.id.toString(),
  }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;
  const project = projectsData.find((p) => p.id.toString() === resolvedParams.id);

  if (!project) {
    notFound();
  }

  return <ProjectDetailClient project={project} />;
}
