export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // No header or footer — the project detail page is a full-screen modal-style view
  return <>{children}</>;
}
