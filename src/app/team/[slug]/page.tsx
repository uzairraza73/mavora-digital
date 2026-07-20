import { teamMembers } from '@/data/teamMembers';
import { notFound } from 'next/navigation';
import TeamProfileClient from './TeamProfileClient';

export function generateStaticParams() {
  return teamMembers.map((m) => ({ slug: m.slug }));
}

export default async function TeamMemberPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const member = teamMembers.find((m) => m.slug === slug);
  if (!member) notFound();
  return <TeamProfileClient member={member} />;
}
