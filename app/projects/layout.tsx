import type { ReactNode } from "react";

export default function ProjectsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <h2>My project showcase</h2>
      {children}
    </>
  );
}
